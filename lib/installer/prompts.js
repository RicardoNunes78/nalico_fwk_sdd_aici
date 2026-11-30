import inquirer from 'inquirer';
import { readdirSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { applyOrangeTheme, ORANGE_PREFIX } from './orange-prompts.js';
import { buildStackSteps, buildStackObject } from './stack.js';
import { runWizard } from './wizard.js';

applyOrangeTheme();

const __dirname = dirname(fileURLToPath(import.meta.url));
const AGENTS_DIR = resolve(__dirname, '..', '..', 'agents');

// Todos os agentes disponíveis no pacote: tudo que existe em agents/
export function listAllAgents() {
  return readdirSync(AGENTS_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .sort();
}

const DISCOVERY_CORE = [
  'nalico',
  'nalico-autonomous',
  'nalico-scout',
  'nalico-archaeologist',
  'nalico-detective',
  'nalico-architect',
  'nalico-writer',
  'nalico-reviewer',
  'nalico-visor',
  'nalico-data-master',
  'nalico-design-system',
  'nalico-agents-help',
  'nalico-reconstructor',
];

const MIGRATION_TEAM = [
  'nalico-migrate',
  'nalico-paradigm-advisor',
  'nalico-curator',
  'nalico-strategist',
  'nalico-designer',
  'nalico-screen-translator',
  'nalico-inspector',
];

const TRANSLATORS = [
  'nalico-n8n',
];

const PRICING_TEAM = [
  'nalico-pricing',
  'nalico-pricing-advisor',
  'nalico-pricing-research',
  'nalico-pricing-profile',
  'nalico-pricing-size',
  'nalico-pricing-estimate',
  'nalico-pricing-product',
];

const FORWARD_TEAM = [
  'nalico-forward',
  'nalico-forward-autonomous',
  'nalico-requirements',
  'nalico-clarify',
  'nalico-plan',
  'nalico-to-do',
  'nalico-audit',
  'nalico-quality',
  'nalico-coding',
  'nalico-code-express',
  'nalico-add',
  'nalico-sync',
  'nalico-principles',
  'nalico-resume',
];

const DOCS_TEAM = [
  // Orquestrador e 4 agentes especialistas
  'nalico-docs',
  'nalico-docs-mapper',
  'nalico-docs-analyst',
  'nalico-docs-storyteller',
  'nalico-docs-publisher',
  // Skills compartilhadas consumidas pelo time
  'nalico-arquitetura-3d',
  'nalico-selo-generativo',
  'nalico-highcharts-visualizer',
  'nalico-especialista-d3',
  'nalico-image-prompt-json',
];

const IDEATION_TEAM = [
  'nalico-brainstorm',
  'nalico-framer',
  'nalico-explorer',
  'nalico-challenger',
  'nalico-arbiter',
  'nalico-pre-spec',
];

const NEW_PROJECT_TEAM = [
  'nalico-new',
  'nalico-ideator',
  'nalico-researcher',
  'nalico-drafter',
  'nalico-specs',
];

const BUGS_TEAM = [
  'nalico-debugger',
  'nalico-debugger-fix',
  'nalico-debugger-debate',
  'nalico-depth-inspection',
  'nalico-debugger-graph',
];

const REFACTOR_TEAM = [
  'nalico-refactor',
  'nalico-restructure',
  'nalico-modularize',
  'nalico-decouple',
  'nalico-optimize',
  'nalico-simplify',
  'nalico-standardize',
  'nalico-prune',
];

// Time de Front-end: o Impeccable (Paul Bakaus, Apache License 2.0),
// vendorizado em agents/impeccable/ por scripts/sync-impeccable.mjs.
const FRONTEND_TEAM = [
  'impeccable',
];

export const DISCOVERY_AGENT_IDS = DISCOVERY_CORE;
export const MIGRATION_AGENT_IDS = MIGRATION_TEAM;
export const TRANSLATOR_AGENT_IDS = TRANSLATORS;
export const FORWARD_AGENT_IDS = FORWARD_TEAM;
export const PRICING_AGENT_IDS = PRICING_TEAM;
export const DOCS_AGENT_IDS = DOCS_TEAM;
export const IDEATION_AGENT_IDS = IDEATION_TEAM;
export const NEW_PROJECT_AGENT_IDS = NEW_PROJECT_TEAM;
export const BUGS_AGENT_IDS = BUGS_TEAM;
export const REFACTOR_AGENT_IDS = REFACTOR_TEAM;
export const FRONTEND_AGENT_IDS = FRONTEND_TEAM;

const P = { prefix: ORANGE_PREFIX };
const promptTitle = (number, message, suffix = 'none') => {
  const tail = suffix === 'checkbox' ? '\n\n' : suffix === 'list' ? '\n' : '';
  return `\n${number}. ${message}${tail}`;
};

export async function runInstallPrompts(detectedEngines) {
  const engineChoices = detectedEngines.map(e => ({
    name: `${e.name}${e.star ? ' (recommended)' : ''}`,
    value: e.id,
    checked: e.detected,
  }));

  // Itens 1 a 9 e, em seguida, a stack (itens 10 a 17). Cada item pode voltar ao anterior.
  const steps = [
    {
      id: 'engines', kind: 'checkbox', required: true,
      title: promptTitle(1, 'Engines Harness to support', 'checkbox'),
      choices: (a) => engineChoices.map(c => ({
        ...c,
        checked: Array.isArray(a.engines) ? a.engines.includes(c.value) : c.checked,
      })),
    },
    {
      id: 'project_name', kind: 'input',
      title: promptTitle(2, 'Project name:'),
      default: () => process.cwd().split(/[\\/]/).pop(),
      validate: (t) => t.length > 0 || 'Name cannot be empty.',
    },
    {
      id: 'brief', kind: 'input',
      title: promptTitle(3, 'Brief: o que você quer construir?'),
      validate: (t) => t.length > 0 || 'Descreva o que você quer construir.',
    },
    {
      id: 'user_name', kind: 'input',
      title: promptTitle(4, 'What should the agents call you?'),
      validate: (t) => t.length > 0 || 'Name cannot be empty.',
    },
    { id: 'chat_language', kind: 'input', title: promptTitle(5, 'Language for agent interactions:'), default: 'pt-br' },
    { id: 'doc_language', kind: 'input', title: promptTitle(6, 'Language for generated documents and specs:'), default: 'Português' },
    { id: 'output_folder', kind: 'input', title: promptTitle(7, 'Output folder for specs:'), default: '_nalico_sdd' },
    {
      id: 'git_strategy', kind: 'list',
      title: promptTitle(8, 'How to handle artifacts in git?', 'list'),
      choices: [
        { name: 'Commit with the project (recommended for teams)', value: 'commit' },
        { name: 'Add to .gitignore (personal use)', value: 'gitignore' },
      ],
    },
    {
      id: 'answer_mode', kind: 'list',
      title: promptTitle(9, 'How do you prefer to answer agent questions?', 'list'),
      choices: [
        { name: 'In the chat (faster)', value: 'chat' },
        { name: 'In the questions.md file (more organized)', value: 'file' },
      ],
    },
    ...buildStackSteps(),
  ];

  const raw = await runWizard(steps);
  const stack = buildStackObject(raw);

  // Todos os agentes são sempre instalados, sem seleção
  return {
    engines: raw.engines,
    project_name: String(raw.project_name).trim(),
    brief: String(raw.brief).trim(),
    user_name: String(raw.user_name).trim(),
    chat_language: String(raw.chat_language).trim(),
    doc_language: String(raw.doc_language).trim(),
    output_folder: String(raw.output_folder).trim(),
    git_strategy: raw.git_strategy,
    answer_mode: raw.answer_mode,
    agents: listAllAgents(),
    stack,
  };
}

export async function askMergeStrategy(filePath) {
  const { strategy } = await inquirer.prompt([
    {
      ...P,
      type: 'list',
      name: 'strategy',
      message: `\nThe file "${filePath}" already exists. What to do?\n\n`,
      loop: false,
      choices: [
        { name: 'Merge: add Nalico content at the end', value: 'merge' },
        { name: 'Skip: keep the file as is', value: 'skip' },
      ],
    },
  ]);
  return strategy;
}
