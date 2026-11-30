// Controlador de perguntas do instalador com opção de voltar ao item anterior.
//
// Cada passo é um objeto:
//   id          chave da resposta
//   kind        'input' | 'list' | 'checkbox'
//   title       texto exibido (já com o número do item)
//   choices     array ou função (answers) => array   (list/checkbox)
//   default     valor ou função (answers) => valor   (input)
//   validate    função (texto) => true | mensagem    (input obrigatório)
//   when        função (answers) => boolean; passo ignorado quando false
//   allowOther  inclui "Outra (descrever)" e pede texto em seguida
//   required    checkbox que exige ao menos uma marcação
//   allowUndefined  inclui "Ainda não decidi"; devolve UNDEFINED
//   preamble    texto impresso uma vez, antes do passo
//
// Navegação: em listas e checkboxes há a opção "← Voltar ao item anterior";
// em campos de texto, digite /voltar. Voltar reabre o passo anterior aplicável,
// com a resposta já dada como padrão.
import inquirer from 'inquirer';
import { ORANGE_PREFIX } from './orange-prompts.js';

export const BACK = '__back__';
export const UNDEFINED = '__undefined__';
export const OTHER = '__other__';

const P = { prefix: ORANGE_PREFIX };
const BACK_LABEL = '← Voltar ao item anterior';
const UNDEFINED_LABEL = 'Ainda não decidi (o /nalico-specs decide depois)';
const OTHER_LABEL = 'Outra (descrever)';
const TEXT_BACK = '/voltar';

function resolve(value, answers) {
  return typeof value === 'function' ? value(answers) : value;
}

async function askText(step, answers, canBack, message) {
  const fallback = resolve(step.default, answers);
  const current = answers[step.id] ?? fallback;
  const { text } = await inquirer.prompt([{
    ...P,
    type: 'input',
    name: 'text',
    message: canBack ? `${message} (/voltar para o item anterior)` : message,
    default: current,
    validate: (v) => {
      const t = String(v ?? '').trim();
      if (canBack && t === TEXT_BACK) return true;
      return step.validate ? step.validate(t) : true;
    },
  }]);
  const t = String(text ?? '').trim();
  if (canBack && t === TEXT_BACK) return BACK;
  return t;
}

async function askOther(step, answers, canBack) {
  const v = await askText(step, answers, canBack, `${step.title} — descreva a escolha:`);
  return v;
}

async function askList(step, answers, canBack) {
  const base = resolve(step.choices, answers) ?? [];
  const choices = base.map(c => (typeof c === 'string' ? { name: c, value: c } : c));
  const extras = [];
  if (step.allowOther) extras.push({ name: OTHER_LABEL, value: OTHER });
  if (step.allowUndefined) extras.push({ name: UNDEFINED_LABEL, value: UNDEFINED });
  if (canBack) extras.push({ name: BACK_LABEL, value: BACK });
  const all = [...choices, ...extras];

  const previous = answers[step.id];
  let defaultIndex = all.findIndex(c => c.value === previous);
  if (defaultIndex < 0) defaultIndex = step.defaultIndex ?? 0;

  const { answer } = await inquirer.prompt([{
    ...P,
    type: 'list',
    name: 'answer',
    message: step.title,
    loop: false,
    default: defaultIndex,
    choices: all,
  }]);

  if (answer === BACK) return BACK;
  if (answer === OTHER) {
    const text = await askOther(step, answers, canBack);
    // Voltar a partir do texto reabre a própria lista, não o passo anterior.
    if (text === BACK) return askList(step, answers, canBack);
    return text;
  }
  return answer;
}

async function askCheckbox(step, answers, canBack) {
  const base = resolve(step.choices, answers) ?? [];
  const extras = [];
  if (step.allowOther) extras.push({ name: OTHER_LABEL, value: OTHER });
  if (canBack) extras.push({ name: BACK_LABEL, value: BACK });

  const { picked } = await inquirer.prompt([{
    ...P,
    type: 'checkbox',
    name: 'picked',
    message: step.title,
    loop: false,
    choices: [...base, ...extras],
  }]);

  if (picked.includes(BACK)) return BACK;
  if (step.required && picked.length === 0) {
    console.log('  Selecione ao menos uma opção.');
    return askCheckbox(step, answers, canBack);
  }
  return picked;
}

// Pergunta um passo. Devolve a resposta, BACK, ou UNDEFINED.
async function askStep(step, answers, canBack) {
  if (step.preamble) console.log(`\n  ${step.preamble}\n`);
  if (step.kind === 'input') return askText(step, answers, canBack, step.title);
  if (step.kind === 'checkbox') return askCheckbox(step, answers, canBack);
  return askList(step, answers, canBack);
}

// Executa os passos em ordem, com histórico para voltar.
// Devolve { [id]: resposta } apenas para os passos aplicáveis ao final.
export async function runWizard(steps) {
  const answers = {};
  const history = [];   // índices dos passos já respondidos, na ordem
  let i = 0;

  while (i < steps.length) {
    const step = steps[i];
    if (step.when && !step.when(answers)) { i++; continue; }

    const canBack = history.length > 0;
    const result = await askStep(step, answers, canBack);

    if (result === BACK) {
      // Volta ao último passo respondido que ainda é aplicável.
      i = history.pop();
      continue;
    }
    answers[step.id] = result;
    history.push(i);
    i++;
  }

  // Remove respostas de passos que deixaram de ser aplicáveis.
  for (const step of steps) {
    if (step.when && !step.when(answers)) delete answers[step.id];
  }
  return answers;
}
