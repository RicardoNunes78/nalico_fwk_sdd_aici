import inquirer from 'inquirer';
import { readdirSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { applyOrangeTheme, ORANGE_PREFIX } from './orange-prompts.js';
import { runStackPrompts } from './stack.js';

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

  const answers = await inquirer.prompt([
    {
      ...P,
      type: 'checkbox',
      name: 'engines',
      message: promptTitle(1, 'Engines Harness to support', 'checkbox'),
      choices: engineChoices,
      loop: false,
      pageSize: 12,
      validate: (selected) => selected.length > 0 || 'Select at least one engine.',
    },
    {
      ...P,
      type: 'input',
      name: 'project_name',
      message: promptTitle(2, 'Project name:'),
      default: process.cwd().split(/[\\/]/).pop(),
      validate: (v) => v.trim().length > 0 || 'Name cannot be empty.',
    },
    {
      ...P,
      type: 'input',
      name: 'user_name',
      message: promptTitle(3, 'What should the agents call you?'),
      validate: (v) => v.trim().length > 0 || 'Name cannot be empty.',
    },
    {
      ...P,
      type: 'input',
      name: 'chat_language',
      message: promptTitle(4, 'Language for agent interactions:'),
      default: 'pt-br',
    },
    {
      ...P,
      type: 'input',
      name: 'doc_language',
      message: promptTitle(5, 'Language for generated documents and specs:'),
      default: 'Português',
    },
    {
      ...P,
      type: 'input',
      name: 'output_folder',
      message: promptTitle(6, 'Output folder for specs:'),
      default: '_nalico_sdd',
    },
    {
      ...P,
      type: 'list',
      name: 'git_strategy',
      message: promptTitle(7, 'How to handle artifacts in git?', 'list'),
      loop: false,
      choices: [
        { name: 'Commit with the project (recommended for teams)', value: 'commit' },
        { name: 'Add to .gitignore (personal use)', value: 'gitignore' },
      ],
    },
    {
      ...P,
      type: 'list',
      name: 'answer_mode',
      message: promptTitle(8, 'How do you prefer to answer agent questions?', 'list'),
      loop: false,
      choices: [
        { name: 'In the chat (faster)', value: 'chat' },
        { name: 'In the questions.md file (more organized)', value: 'file' },
      ],
    },
  ]);

  // Stack: sugestões com seleção, gravadas em .nalico/stack.json
  const stack = await runStackPrompts();

  // Todos os agentes são sempre instalados, sem seleção
  return {
    ...answers,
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
