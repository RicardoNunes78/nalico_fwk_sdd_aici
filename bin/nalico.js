#!/usr/bin/env node

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import chalk from 'chalk';
import { clearTerminalForLogo, renderNalicoLogo } from '../lib/utils/banner.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, '../package.json'), 'utf8'));

const [,, command, ...args] = process.argv;

const commands = {
  install:            () => import('../lib/commands/install.js'),
  update:             () => import('../lib/commands/update.js'),
  status:             () => import('../lib/commands/status.js'),
  uninstall:          () => import('../lib/commands/uninstall.js'),
  'add-engine':       () => import('../lib/commands/add-engine.js'),
  'export-diagrams':  () => import('../lib/commands/export-diagrams.js'),
};

if (!command || command === '--help' || command === '-h') {
  clearTerminalForLogo();
  console.log(renderNalicoLogo(chalk) + `

  nalico v${pkg.version}

  Uso: npx nalico <comando>

  Comandos:
    install            Instala o Nalico no projeto atual (todos os agentes)
    update             Atualiza tudo para a última versão (todos os agentes)
    status             Mostra o estado atual da análise
    uninstall          Remove o Nalico do projeto
    add-engine         Adiciona suporte a uma engine
    export-diagrams    Exporta diagramas Mermaid como imagens SVG/PNG
                       Opções: --format=svg|png  --output=<pasta>
                       Requer: npm install -g @mermaid-js/mermaid-cli

  Fluxos principais no chat (após a instalação):
    /nalico          Descobre e documenta um sistema existente
    /nalico-new      Cria PRD e specs para um projeto novo
    /nalico-specs    Entrevista e cria specs por feature (regras RN-NN-NNN e ordem)
    /nalico-forward  Implementa ou evolui código a partir das specs
    /nalico-migrate  Planeja a migração de um sistema legado
    /nalico-docs     Gera o mini-site visual da documentação

  Documentação: https://github.com/RicardoNunes78/nalico_fwk_sdd_aici
  `);
  process.exit(0);
}

if (command === '--version' || command === '-v') {
  console.log(pkg.version);
  process.exit(0);
}

if (!commands[command]) {
  console.error(`\n  Comando desconhecido: "${command}"`);
  console.error('  Execute "npx nalico --help" para ver os comandos disponíveis.\n');
  process.exit(1);
}

const mod = await commands[command]();
await mod.default(args);
