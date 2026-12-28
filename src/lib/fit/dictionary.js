// The words job descriptions use, mapped to the skill names in evidence.js.
// A plain lookup, like the skill extractor in HireLens: "EKS" and "k8s" both
// become Kubernetes, and nothing is guessed.

const MINE = {
    Python: ['python', 'python3'],
    Java: ['java'],
    'TypeScript/JavaScript': ['typescript', 'javascript', 'ts', 'js', 'es6'],
    C: ['c programming', 'c language'],
    SQL: ['sql'],
    DBMS: ['dbms', 'rdbms', 'relational databases', 'relational database', 'databases', 'database'],
    'Operating Systems': ['operating systems', 'operating system'],
    'Computer Networks': ['computer networks', 'networking', 'tcp/ip', 'tls', 'dns'],
    OOP: ['oop', 'object-oriented', 'object oriented'],
    'Node.js': ['node.js', 'nodejs', 'node'],
    'Express.js': ['express', 'express.js', 'expressjs'],
    Fastify: ['fastify'],
    FastAPI: ['fastapi'],
    Flask: ['flask'],
    'RESTful APIs': ['rest', 'restful', 'rest api', 'rest apis', 'apis', 'api', 'api design'],
    Microservices: ['microservices', 'microservice', 'service-oriented', 'distributed systems', 'distributed system'],
    OpenAPI: ['openapi', 'swagger'],
    Prisma: ['prisma', 'orm'],
    Drizzle: ['drizzle'],
    LangGraph: ['langgraph'],
    LangChain: ['langchain', 'llamaindex'],
    RAG: ['rag', 'retrieval-augmented', 'retrieval augmented', 'vector search', 'embeddings', 'vector database', 'vector databases', 'semantic search'],
    pgvector: ['pgvector'],
    ChromaDB: ['chroma', 'chromadb'],
    'LLM Evals': ['evals', 'evaluations', 'eval', 'llm evaluation', 'model evaluation', 'evaluation'],
    QLoRA: ['qlora', 'lora', 'fine-tuning', 'fine tuning', 'finetuning'],
    'OpenAI/Gemini APIs': ['openai', 'gemini', 'llm', 'llms', 'large language models', 'large language model', 'gpt', 'claude', 'generative ai', 'genai', 'prompt engineering'],
    'LLM agents': ['agents', 'ai agents', 'agentic', 'tool calling', 'function calling', 'mcp'],
    'Prompt injection defence': ['prompt injection', 'guardrails', 'llm security'],
    PostgreSQL: ['postgresql', 'postgres', 'psql'],
    MySQL: ['mysql', 'mariadb'],
    MongoDB: ['mongodb', 'mongo'],
    SQLite: ['sqlite'],
    Supabase: ['supabase'],
    Redis: ['redis', 'caching', 'cache'],
    Firebase: ['firebase', 'firestore'],
    BullMQ: ['bullmq'],
    'Message queues': ['message queues', 'message queue', 'queues', 'queue', 'job queues', 'async processing', 'asynchronous processing', 'background jobs', 'pub/sub', 'pubsub', 'event-driven'],
    AWS: ['aws', 'amazon web services', 's3', 'ec2', 'iam', 'ecr'],
    GCP: ['gcp', 'google cloud', 'cloud run'],
    Docker: ['docker', 'containers', 'containerisation', 'containerization', 'containerised', 'containerized', 'docker compose'],
    Kubernetes: ['kubernetes', 'k8s', 'eks', 'gke', 'aks'],
    Helm: ['helm'],
    Kyverno: ['kyverno', 'admission control', 'opa', 'gatekeeper'],
    Terraform: ['terraform', 'infrastructure as code', 'infrastructure-as-code', 'iac', 'opentofu'],
    'GitHub Actions': ['github actions'],
    'CI/CD': ['ci/cd', 'cicd', 'ci', 'continuous integration', 'continuous delivery', 'deployment pipelines', 'build pipelines'],
    Prometheus: ['prometheus', 'monitoring', 'observability', 'alerting'],
    Grafana: ['grafana'],
    Linux: ['linux', 'unix', 'bash', 'shell scripting'],
    'SAST/DAST': ['sast', 'dast', 'semgrep', 'owasp zap', 'zap', 'bandit', 'vulnerability scanning', 'security scanning', 'code scanning', 'sca'],
    'Supply-chain security': ['supply chain', 'supply-chain', 'sbom', 'cosign', 'sigstore', 'slsa'],
    'Application security': ['application security', 'appsec', 'owasp', 'secure coding', 'devsecops', 'web security', 'security', 'threat modelling', 'threat modeling'],
    'JWT/RBAC': ['jwt', 'oauth', 'rbac', 'authentication', 'authorization', 'authorisation', 'access control'],
    WebSockets: ['websockets', 'websocket', 'socket.io'],
    'Real-time systems': ['real-time', 'realtime', 'real time'],
    React: ['react', 'react.js', 'reactjs', 'frontend', 'front-end', 'front end'],
    'React Native': ['react native', 'expo'],
    'Next.js': ['next.js', 'nextjs'],
    'HTML/CSS': ['html', 'css', 'tailwind'],
    'Component library': ['component library', 'design system', 'design systems'],
    Testing: ['testing', 'unit tests', 'unit testing', 'integration tests', 'pytest', 'playwright', 'automated tests', 'automated testing', 'test automation', 'tests', 'jest', 'tdd'],
    'Schema design': ['schema design', 'data modelling', 'data modeling', 'data model', 'database design', 'schemas', 'migrations'],
    Performance: ['performance', 'latency', 'query optimization', 'query optimisation', 'optimization', 'optimisation', 'profiling', 'query plan', 'query plans'],
    'Data Structures & Algorithms': ['data structures', 'algorithms', 'dsa', 'problem solving', 'problem-solving', 'competitive programming'],
    'Graph algorithms': ['graph algorithms', 'graphs'],
    'Machine learning': ['machine learning', 'ml', 'scikit-learn', 'sklearn'],
    'Speech recognition': ['speech recognition', 'speech-to-text', 'speech to text', 'asr', 'voice ai', 'transcription'],
    'Data analysis': ['data analysis', 'data analytics', 'analytics', 'dashboards', 'dashboard', 'kpi', 'kpis', 'forecasting', 'business intelligence'],
    'Anomaly detection': ['anomaly detection', 'fraud detection'],
    'three.js': ['three.js', 'webgl'],
    Teaching: ['mentoring', 'mentor', 'mentorship', 'teaching', 'coaching'],
    Pitching: ['pitching', 'presenting', 'presentation skills'],
    'Client work': ['client-facing', 'client facing', 'customer-facing', 'customer facing', 'stakeholder', 'stakeholders'],
    Agile: ['agile', 'scrum', 'sprints'],
    Git: ['git', 'github', 'version control', 'code review', 'code reviews'],
    'Load Balancing': ['load balancing', 'load balancer'],
    Sharding: ['sharding'],
    Replication: ['replication'],
    Multithreading: ['multithreading', 'concurrency', 'concurrent', 'multi-threaded', 'threading', 'asyncio'],
};

// Things I have no evidence for. `near` names the closest thing I do have.
const NOT_MINE = {
    Swift: { words: ['swift', 'swiftui', 'uikit', 'objective-c'] },
    iOS: { words: ['ios'], near: 'React Native' },
    'Native app tooling': { words: ['xcode', 'app store', 'cocoapods', 'testflight', 'play store'] },
    Android: { words: ['android', 'jetpack compose'], near: 'React Native' },
    Kotlin: { words: ['kotlin'] },
    Flutter: { words: ['flutter', 'dart'], near: 'React Native' },
    Go: { words: ['golang', 'go'], caseSensitive: ['Go'] },
    Rust: { words: ['rust'] },
    'C++': { words: ['c++'] },
    'C# / .NET': { words: ['c#', '.net', 'asp.net', 'dotnet'] },
    Ruby: { words: ['ruby', 'ruby on rails', 'rails'] },
    PHP: { words: ['php', 'laravel'] },
    Scala: { words: ['scala'] },
    'Spring Boot': { words: ['spring', 'spring boot', 'springboot'] },
    Django: { words: ['django'], near: 'FastAPI' },
    NestJS: { words: ['nestjs', 'nest.js'], near: 'Fastify' },
    Angular: { words: ['angular'], near: 'React' },
    Vue: { words: ['vue', 'vue.js', 'nuxt'], near: 'React' },
    GraphQL: { words: ['graphql'], near: 'RESTful APIs' },
    gRPC: { words: ['grpc', 'protobuf', 'protocol buffers'], near: 'RESTful APIs' },
    Kafka: { words: ['kafka', 'kinesis'], near: 'Message queues' },
    RabbitMQ: { words: ['rabbitmq', 'sqs', 'celery'], near: 'Message queues' },
    Azure: { words: ['azure'], near: 'AWS' },
    Elasticsearch: { words: ['elasticsearch', 'opensearch', 'elk'], near: 'pgvector' },
    DynamoDB: { words: ['dynamodb', 'cassandra'], near: 'Firebase' },
    Snowflake: { words: ['snowflake', 'bigquery', 'redshift', 'databricks', 'dbt'], near: 'SQL' },
    Spark: { words: ['spark', 'pyspark', 'hadoop', 'airflow'] },
    PyTorch: { words: ['pytorch', 'tensorflow', 'keras', 'jax', 'cuda'], near: 'Machine learning' },
    Jenkins: { words: ['jenkins', 'gitlab ci', 'circleci', 'argocd', 'argo cd'], near: 'CI/CD' },
    Ansible: { words: ['ansible', 'pulumi', 'cloudformation', 'puppet'], near: 'Terraform' },
    Datadog: { words: ['datadog', 'new relic', 'splunk', 'opentelemetry', 'siem'], near: 'Prometheus' },
    'Penetration testing': { words: ['penetration testing', 'pentesting', 'pen testing', 'burp suite', 'red team', 'red teaming'], near: 'SAST/DAST' },
    'Compliance frameworks': { words: ['soc 2', 'soc2', 'iso 27001', 'pci dss', 'pci-dss', 'hipaa', 'gdpr'] },
    'On-call': { words: ['on-call', 'on call', 'pagerduty', 'incident response'] },
    'People management': { words: ['people management', 'line management', 'manage a team', 'managing a team', 'lead a team', 'leading a team', 'direct reports', 'hiring'] },
    Embedded: { words: ['embedded', 'firmware', 'rtos', 'fpga', 'verilog'] },
    Blockchain: { words: ['solidity', 'smart contracts', 'web3', 'blockchain'] },
    SAP: { words: ['sap', 'salesforce', 'servicenow'] },
};

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Word boundaries that understand "c++", ".net" and "ci/cd"
const pattern = (words) => `(?<![\\w+#.-])(?:${words.map(escape).join('|')})(?![\\w+#]|\\.\\w|-\\w)`;

const entries = [
    ...Object.entries(MINE).flatMap(([skill, words]) => words.map((w) => ({ word: w, skill, mine: true }))),
    ...Object.entries(NOT_MINE).flatMap(([skill, d]) => d.words.map((w) => ({ word: w, skill, mine: false, near: d.near, caseSensitive: d.caseSensitive?.[0] && w === 'go' ? 'Go' : null }))),
].sort((a, b) => b.word.length - a.word.length); // longest first, so "react native" beats "react"

const byWord = new Map(entries.map((e) => [e.word, e]));
const ANY = new RegExp(pattern(entries.map((e) => e.word)), 'gi');

// Generic words that only count when nothing more specific is on the line
const WEAK = new Set(['api', 'apis', 'security', 'database', 'databases', 'tests', 'testing', 'performance', 'monitoring', 'queue', 'cache', 'evaluation', 'node', 'schemas', 'frontend', 'front-end', 'front end', 'github', 'graphs', 'optimization', 'optimisation']);

/** Every skill named in a piece of text, in order, once each. */
export function extractSkills(text) {
    const found = [];
    for (const m of text.matchAll(ANY)) {
        const entry = byWord.get(m[0].toLowerCase());
        if (!entry) continue;
        if (entry.caseSensitive && m[0] !== entry.caseSensitive) continue; // "go" the verb
        if (/^(ts|js|ci|ml|c)$/.test(m[0])) continue; // lower-case initials are usually something else
        if (found.some((f) => f.skill === entry.skill)) continue;
        found.push({ skill: entry.skill, word: m[0], mine: entry.mine, near: entry.near, weak: WEAK.has(entry.word) });
    }
    const strong = found.filter((f) => !f.weak);
    return strong.length ? strong : found;
}

/** The canonical name for one typed skill, or null. */
export const matchSkill = (word) => {
    const e = byWord.get(word.toLowerCase().trim());
    return e?.mine ? e.skill : null;
};
