#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Valida a saída do /nalico-specs (_nalico_sdd/specs/).

Uso:
    python scripts/check-specs.py [pasta-das-specs]

Padrão: _nalico_sdd/specs (relativo ao diretório atual).
Sai com código 1 se houver erros; avisos não reprovam.

Regras verificadas (ver agents/nalico-specs/SKILL.md):
  - index.md existe e lista cada arquivo de feature
  - stack.md existe e não tem tecnologias ⚠️ INDEFINIDO nem 🟡 pendentes (avisos)
  - cada feature tem a seção '2. Stack aplicável'
  - arquivos NN-slug.md, numeração contígua a partir de 01
  - cada regra RN-NN-MMM tem ID único, prefixo NN igual ao do arquivo,
    e as formas **Quando:** e **Então:** (regras canceladas são ignoradas)
  - status ∈ {rascunho, aprovada}
  - dependências ("Depende de") apontam para features existentes e anteriores
  - termos vagos sem valor geram aviso
"""
import os
import re
import sys

VAGUE = ["rápido", "rápida", "rápidos", "rápidas", "rapido", "rapida",
         "seguro", "segura", "seguros", "seguras",
         "geralmente", "normalmente", "etc.", "depende"]
STATUS_OK = ("rascunho", "aprovada", "decidida")
FILE_RE = re.compile(r"^(\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$")
RULE_RE = re.compile(r"^### RN-(\d{2})-(\d{3}):", re.M)
DEP_RE = re.compile(r"\*\*Depende de:\*\*\s*(.+)")
STATUS_RE = re.compile(r"\*\*Status:\*\*\s*(.+)")


def split_rules(text):
    """Devolve lista de (id, bloco) para cada regra."""
    out = []
    matches = list(RULE_RE.finditer(text))
    for i, m in enumerate(matches):
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        block = text[m.start():end]
        # encerra o bloco na próxima seção de nível 2
        nxt = re.search(r"^## ", block, re.M)
        if nxt:
            block = block[:nxt.start()]
        out.append((f"RN-{m.group(1)}-{m.group(2)}", m.group(1), block))
    return out


def main(argv):
    # Força saída UTF-8: o console do Windows usa cp1252 por padrão e quebra com ✓ / ✗.
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    base = argv[1] if len(argv) > 1 else os.path.join("_nalico_sdd", "specs")
    errors, warnings, ok = [], [], []

    if not os.path.isdir(base):
        print(f"✗ pasta não encontrada: {base}")
        return 1

    index_path = os.path.join(base, "index.md")
    if not os.path.isfile(index_path):
        errors.append("index.md ausente")
        index_text = ""
    else:
        index_text = open(index_path, encoding="utf-8").read()
        ok.append("index.md existe")

    stack_path = os.path.join(base, "stack.md")
    if not os.path.isfile(stack_path):
        errors.append("stack.md ausente (fase 1b de stack não foi concluída)")
    else:
        stack_text = open(stack_path, encoding="utf-8").read()
        ok.append("stack.md existe")
        if "INDEFINIDO" in stack_text:
            warnings.append("stack.md: há tecnologias ⚠️ INDEFINIDO")
        if "🟡" in stack_text:
            warnings.append("stack.md: há tecnologias 🟡 sugeridas ainda não confirmadas")

    files = sorted(f for f in os.listdir(base)
                   if f.endswith(".md") and f not in ("index.md", "stack.md"))
    if not files:
        errors.append("nenhuma spec de feature (NN-slug.md) encontrada")

    nums = []
    feature_ids = set()
    all_rule_ids = {}
    for f in files:
        if not FILE_RE.match(f):
            errors.append(f"{f}: nome fora do padrão NN-slug.md")
            continue
        nums.append(int(f[:2]))
        feature_ids.add(f[:2])

    start = 0 if 0 in nums else 1
    if nums and nums != list(range(start, start + len(nums))):
        warnings.append(f"numeração não contígua a partir de {start:02d}: {nums}")

    for f in files:
        if not FILE_RE.match(f):
            continue
        nn = f[:2]
        path = os.path.join(base, f)
        text = open(path, encoding="utf-8").read()

        if f not in index_text:
            errors.append(f"{f}: não aparece em index.md")

        if "## 2. Stack aplicável" not in text:
            errors.append(f"{f}: falta a seção '2. Stack aplicável'")

        st = STATUS_RE.search(text)
        if not st:
            errors.append(f"{f}: campo **Status:** ausente")
        else:
            value = st.group(1).lower()
            if not any(s in value for s in STATUS_OK):
                errors.append(f"{f}: status inválido ({st.group(1).strip()})")

        dep = DEP_RE.search(text)
        if dep:
            deps = re.findall(r"\b(\d{2})\b", dep.group(1))
            for d in deps:
                if d not in feature_ids:
                    errors.append(f"{f}: depende de {d}, que não existe")
                elif int(d) >= int(nn):
                    errors.append(f"{f}: depende de {d}, que não vem antes na ordem")
        elif "nenhuma" not in text.lower():
            warnings.append(f"{f}: campo **Depende de:** ausente")

        rules = split_rules(text)
        if not rules:
            warnings.append(f"{f}: nenhuma regra RN-NN-MMM encontrada")

        for rid, rn_nn, block in rules:
            if rn_nn != nn:
                errors.append(f"{f}: regra {rid} usa prefixo {rn_nn}, esperado {nn}")
            if rid in all_rule_ids:
                errors.append(f"{rid}: ID duplicado (também em {all_rule_ids[rid]})")
            else:
                all_rule_ids[rid] = f
            if "(cancelada)" in block.splitlines()[0]:
                continue
            if "**Quando:**" not in block or "**Então:**" not in block:
                errors.append(f"{rid} ({f}): falta **Quando:** ou **Então:**")
            low = block.lower()
            for v in VAGUE:
                if v in low:
                    warnings.append(f"{rid} ({f}): termo vago '{v}' sem valor definido")
                    break

        sec = re.search(r"^## \d+\. Pendências.*?(?=^## |\Z)", text, re.M | re.S)
        pend = re.findall(r"^- \[ \] .*$", sec.group(0), re.M) if sec else []
        if pend:
            warnings.append(f"{f}: {len(pend)} pendência(s) em aberto")

        ok.append(f"{f}: {len(rules)} regra(s) verificada(s)")

    for line in ok:
        print(f"  ✓ {line}")
    for line in warnings:
        print(f"  ! {line}")
    for line in errors:
        print(f"  ✗ {line}")

    print()
    print(f"RESULTADO: {'✗' if errors else '✓'} {len(errors)} erro(s), {len(warnings)} aviso(s), {len(all_rule_ids)} regra(s) no total")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
