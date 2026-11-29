# Los agentes del greenfield

Cinco agentes forman el equipo **Code New Project Agents**. El orquestador (`/nalico-new`) conduce los otros cuatro en secuencia fija. Cada agente lee lo que el anterior produjo y añade su propio artefacto.

---

## Pipeline

```
Nalico New (orquestador)
        │
        ▼
Ideator → Researcher → Drafter → Specs
```

Hay un checkpoint `CONTINUAR` entre agentes. El orquestador nunca avanza por sí solo.

---

## 1. Nalico New (orquestador)

**Comando:** `/nalico-new`

Lee el brief inicial (pasado inline o preguntado de forma interactiva), guarda `_nalico_sdd/newproject-brief.md`, conduce los cuatro agentes funcionales en orden fijo y registra checkpoint en `state.json#newproject_progress` después de cada etapa.

Detecta re-ejecución: si ya existe un pipeline en curso, pregunta si quiere continuar, recrear o re-ejecutar desde un agente específico.

**Produce:** `_nalico_sdd/newproject-brief.md` y el estado del orquestador en `state.json#newproject_progress`.

---

## 2. Ideator

**Comando:** `/nalico-ideator`

Brainstorm estructurado con seis preguntas divergentes: problema raíz, valor entregado, alternativas, público objetivo bruto, métricas de éxito, premisas peligrosas. Hace una pregunta por vez (cuando el motor no soporta agrupar bien), espera la respuesta antes de continuar y nunca colapsa las preguntas en un único prompt.

**Produce:** `_nalico_sdd/ideation.md`.

---

## 3. Researcher

**Comando:** `/nalico-researcher`

Transforma el público objetivo bruto de `ideation.md` en 1 a 3 personas estructuradas con jornadas (entrada, fricción, desenlace). El usuario elige cuántas personas; el agente solo sugiere según la amplitud de la descripción del público.

**Produce:** `_nalico_sdd/personas.md`.

---

## 4. Drafter

**Comando:** `/nalico-drafter`

Sintetiza ideation y personas en un PRD completo: problema, métricas de éxito, alcance, no-objetivos, restricciones, riesgos, preguntas abiertas. Actúa como sintetizador, no como entrevistador: extrae todo lo que puede de las dos fuentes y hace como máximo dos preguntas de cobertura para llenar los gaps más críticos. Lo que quede indefinido se marca con `🟡 [INDEFINIDO, validar con usuario]`.

**Produce:** `_nalico_sdd/prd.md`.

---

## 5. Specs por feature

**Comando:** `/nalico-specs`

Entrevista al usuario feature por feature y escribe una spec por feature, con reglas de negocio numeradas (`RN-NN-MMM`, en la forma *Cuando / Entonces / Si no*), criterios de aceptación, pasos de implementación y orden de ejecución. Cada regla proviene de una respuesta del usuario; lo que el agente tuvo que inferir se marca con `⚠️ inferida` y se lista en Pendientes.

Se ejecuta de forma independiente o como etapa de specs de `/nalico-new`. En modo guiado hace preguntas. En modo expreso se ejecuta sin preguntas: deriva las features del PRD y marca las reglas inferidas.

**Produce:** `_nalico_sdd/specs/NN-<feature>.md` (uno por feature) y `_nalico_sdd/specs/index.md` (orden de ejecución y estado). `/nalico-forward` lee estos archivos.

---

## Ejecución manual

Casi nunca necesitas llamar a un agente aislado. `/nalico-new` orquesta todo. Pero si un agente falló o quieres rehacer una etapa:

```
/nalico-new                    # detecta pipeline en curso, ofrece Continuar / Recrear / Re-ejecutar
/nalico-ideator                # independiente, lee newproject-brief.md
/nalico-researcher             # independiente, lee ideation.md
/nalico-drafter                # independiente, lee ideation.md más personas.md
/nalico-specs                  # independiente, entrevista y graba specs en _nalico_sdd/specs/
```

Cada agente independiente verifica sus propias precondiciones y aborta con un mensaje claro apuntando al artefacto que falta.
