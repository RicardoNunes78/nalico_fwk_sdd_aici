// Perguntas de stack do instalador (tempo de instalação).
//
// Cada pergunta traz sugestões marcadas e a opção "Ainda não decidi", que deixa
// o item como indefinido para o /nalico-specs resolver depois. O resultado vai
// para .nalico/stack.json, que o /nalico-specs lê na fase 1b para não repetir
// as perguntas. As perguntas rodam no controlador de wizard.js, com opção de voltar.
import { UNDEFINED, OTHER } from './wizard.js';

const STACK_VERSION = 1;

const SUGGESTED = ' (sugerido)';

export const PLATFORMS = [
  { name: 'Web (navegador)' + SUGGESTED, value: 'Web (navegador)' },
  { name: 'API / backend', value: 'API / backend' },
  { name: 'Aplicativo mobile', value: 'Aplicativo mobile' },
  { name: 'Desktop', value: 'Desktop' },
  { name: 'CLI (linha de comando)', value: 'CLI' },
  { name: 'Combinação de plataformas', value: 'Combinação' },
];

// Bibliotecas do ecossistema Spring (Java + Spring Boot).
const SPRING_JAVA_LIBRARIES = [
  { name: 'Spring Web (APIs REST)', checked: true },
  { name: 'Spring Data JPA (persistência de dados)', checked: true },
  { name: 'Hibernate (ORM)', checked: false },
  { name: 'Spring Security (segurança e autorização)', checked: false },
  { name: 'Hibernate Validator (Bean Validation)', checked: true },
  { name: 'Jackson (manipulação de JSON)', checked: true },
  { name: 'MapStruct (mapeamento de objetos e DTOs)', checked: false },
  { name: 'Springdoc OpenAPI (documentação Swagger)', checked: false },
  { name: 'Flyway (versionamento de banco de dados)', checked: true },
  { name: 'Lombok (redução de código repetitivo)', checked: false },
  { name: 'Liquibase (alternativa ao Flyway)', checked: false },
  { name: 'Apache Commons Lang (utilitários Java)', checked: false },
  { name: 'Apache Commons IO (manipulação de arquivos)', checked: false },
  { name: 'Apache POI (manipulação de arquivos Excel)', checked: false },
  { name: 'Caffeine (cache local)', checked: false },
  { name: 'Spring Data Redis (cache distribuído)', checked: false },
  { name: 'Resilience4j (resiliência e tolerância a falhas)', checked: false },
  { name: 'Spring Batch (processamento em lote)', checked: false },
  { name: 'Spring AMQP (mensageria RabbitMQ)', checked: false },
  { name: 'Spring Kafka (mensageria e eventos)', checked: false },
  { name: 'Quartz (agendamento de tarefas)', checked: false },
  { name: 'Spring Mail (envio de e-mails)', checked: false },
  { name: 'Spring Cloud OpenFeign (clientes HTTP declarativos)', checked: false },
];

// Bibliotecas por linguagem. Para Java + Spring Boot, usa a lista Spring acima.
function librariesFor(lang, backendField) {
  if (lang.key === 'java' && backendField?.value === 'Spring Boot') {
    return SPRING_JAVA_LIBRARIES;
  }
  return lang.libraries;
}

export const LANGUAGES = {
  typescript: {
    label: 'TypeScript (Node.js)',
    backend: ['Fastify', 'Express', 'NestJS'],
    orm: ['Prisma', 'TypeORM', 'Drizzle'],
    libraries: [
      { name: 'zod (validação de dados)', checked: true },
      { name: 'vitest (testes)', checked: true },
      { name: 'pino (logs estruturados)', checked: false },
      { name: 'jsonwebtoken (autenticação JWT)', checked: false },
      { name: 'axios (cliente HTTP)', checked: false },
    ],
  },
  python: {
    label: 'Python',
    backend: ['FastAPI', 'Django', 'Flask'],
    orm: ['SQLAlchemy', 'Django ORM'],
    libraries: [
      { name: 'pydantic (validação de dados)', checked: true },
      { name: 'pytest (testes)', checked: true },
      { name: 'structlog (logs estruturados)', checked: false },
      { name: 'PyJWT (autenticação JWT)', checked: false },
      { name: 'httpx (cliente HTTP)', checked: false },
    ],
  },
  java: {
    key: 'java',
    label: 'Java',
    backend: ['Spring Boot', 'Quarkus'],
    orm: ['Hibernate / JPA', 'jOOQ'],
    libraries: [
      { name: 'JUnit 5 (testes)', checked: true },
      { name: 'MapStruct (mapeamento de objetos)', checked: false },
      { name: 'Lombok (redução de código)', checked: false },
      { name: 'Jackson (JSON)', checked: true },
    ],
  },
  csharp: {
    label: 'C# (.NET)',
    backend: ['ASP.NET Core', 'Minimal API'],
    orm: ['Entity Framework Core', 'Dapper'],
    libraries: [
      { name: 'xUnit (testes)', checked: true },
      { name: 'FluentValidation (validação)', checked: true },
      { name: 'Serilog (logs estruturados)', checked: false },
    ],
  },
  go: {
    label: 'Go',
    backend: ['Gin', 'Echo', 'net/http (biblioteca padrão)'],
    orm: ['GORM', 'sqlc', 'database/sql'],
    libraries: [
      { name: 'testify (testes)', checked: true },
      { name: 'zap (logs estruturados)', checked: false },
    ],
  },
};

export const FRONTENDS = [
  'React', 'Vue', 'Angular', 'Svelte',
  'Nenhum (somente API ou mobile)',
];

export const DATABASES = [
  { name: 'PostgreSQL' + SUGGESTED, value: 'PostgreSQL' },
  { name: 'MySQL / MariaDB', value: 'MySQL / MariaDB' },
  { name: 'SQLite', value: 'SQLite' },
  { name: 'MongoDB', value: 'MongoDB' },
  { name: 'Nenhum banco de dados', value: 'Nenhum' },
];

export const HOSTINGS = [
  { name: 'Nuvem (AWS, Azure ou GCP)', value: 'Nuvem (AWS, Azure ou GCP)' },
  { name: 'PaaS (Render, Railway ou Heroku)', value: 'PaaS' },
  { name: 'Vercel / Netlify', value: 'Vercel / Netlify' },
  { name: 'Servidor próprio (VPS)', value: 'Servidor próprio' },
  { name: 'Local, sem deploy por enquanto', value: 'Local' },
];

// Converte o valor de uma resposta de lista em campo de stack.
function field(raw) {
  if (raw === UNDEFINED || raw === undefined || raw === null) {
    return { value: null, status: 'undefined' };
  }
  return { value: raw, status: 'decided' };
}

function langKey(answers) {
  return LANGUAGES[answers.language] ? answers.language : null;
}

function langFor(answers) {
  const key = langKey(answers);
  return key ? LANGUAGES[key] : null;
}

// Passos de stack para o controlador de wizard.js.
export function buildStackSteps() {
  const listOpts = { allowOther: true, allowUndefined: true };
  return [
    {
      id: 'platform', kind: 'list', ...listOpts,
      title: '9. Escolha qual o tipo da Stack:',
      preamble: 'Stack: escolha as tecnologias do software. Os itens marcados como (sugerido) são sugestões; você pode mudar qualquer uma.',
      choices: PLATFORMS,
    },
    {
      id: 'language', kind: 'list', ...listOpts,
      title: '10. Escolha a linguagem principal:',
      choices: Object.entries(LANGUAGES).map(([key, lang]) => ({
        name: key === 'typescript' ? lang.label + SUGGESTED : lang.label,
        value: key,
      })),
    },
    {
      id: 'backend', kind: 'list', ...listOpts,
      title: '11. Escolha o framework de backend:',
      when: a => !!langKey(a),
      choices: a => langFor(a).backend.map(v => ({ name: v, value: v })),
    },
    {
      id: 'orm', kind: 'list', ...listOpts,
      title: '12. Escolha o ORM ou acesso a dados:',
      when: a => !!langKey(a),
      choices: a => langFor(a).orm.map(v => ({ name: v, value: v })),
    },
    {
      id: 'frontend', kind: 'list', ...listOpts,
      title: '13. Escolha o frontend:',
      choices: FRONTENDS.map(v => ({ name: v, value: v })),
    },
    {
      id: 'database', kind: 'list', ...listOpts,
      title: '14. Escolha o banco de dados:',
      choices: DATABASES,
    },
    {
      id: 'libraries', kind: 'checkbox', allowOther: true,
      title: '15. Escolha as bibliotecas (sugeridas já marcadas; marque ou desmarque):',
      when: a => !!langKey(a),
      choices: a => librariesFor(langFor(a), { value: a.backend })
        .map(l => ({
          name: l.name,
          value: l.name,
          checked: Array.isArray(a.libraries) ? a.libraries.includes(l.name) : l.checked,
        })),
    },
    {
      id: 'hosting', kind: 'list', ...listOpts,
      title: '16. Escolha a hospedagem:',
      choices: HOSTINGS,
    },
    {
      id: 'notes', kind: 'input',
      title: '17. Restrições ou observações sobre a stack (opcional, Enter para pular):',
      default: '',
    },
  ];
}

// Monta o objeto .nalico/stack.json a partir das respostas do wizard.
export function buildStackObject(a) {
  const fields = {
    platform: field(a.platform),
    language: a.language === UNDEFINED || a.language === undefined
      ? field(undefined)
      : (LANGUAGES[a.language] ? field(LANGUAGES[a.language].label) : field(a.language)),
    backend: langKey(a) ? field(a.backend) : field(undefined),
    orm: langKey(a) ? field(a.orm) : field(undefined),
    frontend: field(a.frontend),
    database: field(a.database),
    hosting: field(a.hosting),
  };

  if (langKey(a) && Array.isArray(a.libraries)) {
    const picked = a.libraries.filter(v => v !== OTHER);
    fields.libraries = { value: picked, status: 'decided' };
    if (a.libraries.includes(OTHER)) {
      fields.libraries.note = 'Há bibliotecas adicionais a definir no /nalico-specs.';
    }
  } else {
    fields.libraries = field(undefined);
  }

  // Premissa Docker First: não é pergunta, sempre decidida
  fields.runtime = { value: 'Docker Desktop (Docker First)', status: 'decided' };

  return {
    version: STACK_VERSION,
    source: 'installer',
    fields,
    notes: String(a.notes ?? '').trim(),
  };
}
