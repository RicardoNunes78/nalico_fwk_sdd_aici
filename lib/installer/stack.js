// Perguntas de stack do instalador (tempo de instalação).
//
// Cada pergunta traz sugestões marcadas e a opção "Ainda não decidi", que deixa
// o item como indefinido para o /nalico-specs resolver depois. O resultado vai
// para .nalico/stack.json, que o /nalico-specs lê na fase 1b para não repetir
// as perguntas.
import inquirer from 'inquirer';
import { ORANGE_PREFIX } from './orange-prompts.js';

const P = { prefix: ORANGE_PREFIX };
const UNDEFINED = '__undefined__';
const OTHER = '__other__';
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

// Cada campo: { value, status: 'decided' | 'undefined' }
function decided(value) {
  return { value, status: 'decided' };
}
function undecided() {
  return { value: null, status: 'undefined' };
}

// Pergunta de lista com "Outra" e "Ainda não decidi" no fim.
async function askList(message, choices, { defaultIndex = 0 } = {}) {
  const { answer } = await inquirer.prompt([{
    ...P,
    type: 'list',
    name: 'answer',
    message,
    loop: false,
    default: defaultIndex,
    choices: [
      ...choices,
      { name: 'Outra (descrever)', value: OTHER },
      { name: 'Ainda não decidi (o /nalico-specs decide depois)', value: UNDEFINED },
    ],
  }]);

  if (answer === UNDEFINED) return undecided();
  if (answer === OTHER) {
    const { text } = await inquirer.prompt([{
      ...P,
      type: 'input',
      name: 'text',
      message: `${message} — descreva a escolha:`,
      validate: v => v.trim().length > 0 || 'Descreva a escolha ou volte e selecione uma opção.',
    }]);
    return decided(text.trim());
  }
  return decided(answer);
}

// Executa as perguntas de stack e devolve o objeto que vai para .nalico/stack.json.
export async function runStackPrompts() {
  console.log('\n  Stack: escolha as tecnologias do software. Os itens marcados como (sugerido) são sugestões; você pode mudar qualquer uma.\n');

  const fields = {};

  fields.platform = await askList('9. Escolha qual o tipo da Stack:', PLATFORMS);

  const { language } = await inquirer.prompt([{
    ...P,
    type: 'list',
    name: 'language',
    message: '10. Escolha a linguagem principal:',
    loop: false,
    default: 0,
    choices: [
      ...Object.entries(LANGUAGES).map(([key, lang]) => ({
        name: key === 'typescript' ? lang.label + SUGGESTED : lang.label,
        value: key,
      })),
      { name: 'Outra (descrever)', value: OTHER },
      { name: 'Ainda não decidi (o /nalico-specs decide depois)', value: UNDEFINED },
    ],
  }]);

  let lang = null;
  if (language === UNDEFINED) {
    fields.language = undecided();
  } else if (language === OTHER) {
    const { text } = await inquirer.prompt([{
      ...P,
      type: 'input',
      name: 'text',
      message: '10. Escolha a linguagem principal — descreva:',
      validate: v => v.trim().length > 0 || 'Descreva a linguagem.',
    }]);
    fields.language = decided(text.trim());
  } else {
    lang = LANGUAGES[language];
    fields.language = decided(lang.label);
  }

  // Frameworks, ORM e bibliotecas dependem da linguagem. Sem linguagem definida,
  // essas perguntas viram "Ainda não decidi" sem perguntar.
  if (lang) {
    fields.backend = await askList('11. Escolha o framework de backend:', lang.backend.map(v => ({ name: v, value: v })), { defaultIndex: 0 });
    fields.orm = await askList('12. Escolha o ORM ou acesso a dados:', lang.orm.map(v => ({ name: v, value: v })), { defaultIndex: 0 });
  } else {
    fields.backend = undecided();
    fields.orm = undecided();
  }

  fields.frontend = await askList('13. Escolha o frontend:', FRONTENDS.map(v => ({ name: v, value: v })));

  fields.database = await askList('14. Escolha o banco de dados:', DATABASES);

  if (lang) {
    const { libraries } = await inquirer.prompt([{
      ...P,
      type: 'checkbox',
      name: 'libraries',
      pageSize: 15,
      message: '15. Escolha as bibliotecas (sugeridas já marcadas; marque ou desmarque):',
      loop: false,
      choices: [
        ...librariesFor(lang, fields.backend).map(l => ({ name: l.name, value: l.name, checked: l.checked })),
        { name: 'Outra (descrever depois, no /nalico-specs)', value: OTHER },
      ],
    }]);
    const picked = libraries.filter(v => v !== OTHER);
    fields.libraries = decided(picked);
    if (libraries.includes(OTHER)) {
      fields.libraries.note = 'Há bibliotecas adicionais a definir no /nalico-specs.';
    }
  } else {
    fields.libraries = undecided();
  }

  fields.hosting = await askList('16. Escolha a hospedagem:', HOSTINGS);

  const { notes } = await inquirer.prompt([{
    ...P,
    type: 'input',
    name: 'notes',
    message: '17. Restrições ou observações sobre a stack (opcional, Enter para pular):',
    default: '',
  }]);

  return {
    version: STACK_VERSION,
    source: 'installer',
    fields,
    notes: notes.trim(),
  };
}
