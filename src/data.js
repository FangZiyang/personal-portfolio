export const profile = {
  name: 'Ryan Fang',
  location: 'Toronto, ON',
  linkedin: 'https://www.linkedin.com/in/ziyang-fang/',
  github: 'https://github.com/FangZiyang',
};

export const currentRole = {
  company: 'LoopX',
  role: 'Software Developer',
  logo: 'loopx.svg',
};

export const experiences = [
  {
    id: 'rbc',
    company: 'Royal Bank of Canada',
    logo: 'rbc.png',
    role: 'Site Reliability Engineering Co-op',
    date: 'Sep 2025 – Apr 2026',
    location: 'Toronto, ON',
    title: 'Keeping AI agents on track',
    description: 'At RBC, I worked on GAIA, a platform where AI agents answer operational questions. A long-running task could span several steps, so the agent needed to remember its progress and recover after an interruption.',
    bullets: [
      'I helped implement agent memory, multi-step workflows and streaming responses with LangGraph and Redis.',
      'I used Elasticsearch APIs to catch and correct malformed results, built Grafana dashboards for task volume, success rates and failures, and migrated CI/CD workflows from Jenkins to GitHub Actions.',
    ],
    stack: 'Python, LangGraph, LangChain, Redis, Elasticsearch, Grafana, GitHub Actions',
    figure: 'GAIA agent workflow',
    path: [
      ['sparkles', 'Run the task', 'LangGraph coordinates the steps.'],
      ['database', 'Save progress', 'Redis stores the state for recovery.'],
      ['code', 'Validate output', 'Elasticsearch checks syntax and structure.'],
    ],
    observation: 'Grafana tracks outcomes across runs.',
  },
  {
    id: 'toronto',
    company: 'City of Toronto',
    logo: 'city.jpg',
    role: 'Software Engineer Co-op',
    date: 'May 2025 – Sep 2025',
    location: 'Toronto, ON',
    title: 'Making city records searchable',
    description: 'City data lived in systems built years apart. I connected those systems through reusable Apache Camel routes and built infrastructure for semantic search and retrieval-augmented generation.',
    bullets: [
      'I built embedding pipelines and integrated Apache Lucene so applications could retrieve relevant records from legacy sources.',
      'I automated configuration checks and added real-time monitoring to catch deployment issues earlier.',
    ],
    stack: 'Java, Spring Boot, Apache Camel, Apache Lucene, Redis, REST APIs',
    figure: 'From legacy data to search',
    path: [
      ['layers', 'Connect systems', 'Camel routes bring in municipal records.'],
      ['database', 'Prepare the index', 'Embedding pipelines prepare content for search.'],
      ['sparkles', 'Retrieve context', 'Lucene finds records for the application.'],
    ],
    observation: 'Configuration checks and live monitoring support deployments.',
  },
];

export const grocery = {
  id: 'meituan',
  company: 'Meituan',
  logo: 'meituan.png',
  role: 'Software Engineer (L5)',
  date: 'Jul 2022 – Jul 2023',
  location: 'Beijing, China',
  metrics: [
    ['57,000', 'Peak queries per second'],
    ['<120 ms', 'Response time at peak'],
    ['30+', 'Service interfaces'],
    ['3 days', 'Manual setup time saved'],
  ],
  features: [
    {
      id: 'product-list',
      label: 'Product list service',
      title: 'One set of rules for every product card',
      description: 'The same item can appear in a cart recommendation, a search result and a category list. Each screen needs a different layout, but the price and promotion have to agree.',
      contribution: 'I standardized card assembly across 30+ interfaces and replaced three days of manual setup with dynamic rules. At peak load, the service handled 57,000 queries per second with response times under 120 ms.',
      stack: 'Java, Spring Boot, Redis, MySQL, RPC',
      steps: [
        ['Filter', 'Select eligible products for the page.'],
        ['Price', 'Apply pricing rules and active promotions.'],
        ['Display', 'Return consistent data for each layout.'],
      ],
      screens: [
        ['cart', 1596, 'Cart suggestions', 'A sold-out cart item appears above suggested noodles at CN¥5.90 and baby bok choy at CN¥1.91.'],
        ['search', 1596, 'Search results', 'Search results include chilled rice pudding at CN¥9.90 with a buy-one-get-one offer.'],
        ['categories', 1684, 'Category list', 'The vegetable list shows baby spinach at CN¥5.19 alongside its regular price of CN¥9.90.'],
      ],
    },
    {
      id: 'meituan-flash-sale',
      label: 'Flash sale service',
      title: 'Keeping a sale live through a traffic spike',
      description: 'When a new sale opens, shoppers arrive together. The page has to show which offers are live, which items are available and when the next sale begins.',
      contribution: 'I coordinated concurrent requests to downstream services and prioritized in-stock products with active promotions. I added a Redis fallback to prevent blank pages, and supported A/B tests, configurable carousels and countdowns.',
      stack: 'Java, Spring Boot, Redis, A/B testing',
      steps: [
        ['Collect', 'Request stock and promotion data in parallel.'],
        ['Prioritize', 'Show active deals with available stock first.'],
        ['Fall back', 'Serve saved content from Redis if needed.'],
      ],
      screens: [
        ['home', 1684, 'Home promotion', 'The home screen shows a countdown for the 10 AM sale and baby cabbage at CN¥5.19.'],
        ['sale', 1684, 'Sale windows', 'The 10 AM deals are live, with a countdown and upcoming sales at 3 PM and 7 PM.'],
        ['offers', 1596, 'Live offers', 'The live feed shows baby napa cabbage at CN¥5.19, a saving of CN¥4.80, with a Buy now button.'],
      ],
    },
  ],
};

export const projects = [
  {
    id: 'qrpc',
    title: 'QRPC',
    logo: 'grpc.svg',
    reference: 'gRPC',
    description: 'A Java framework for remote calls. Like Google’s gRPC, it lets an application call another service through a local interface.',
    detail: 'I worked on service discovery and serialization, with pluggable policies for choosing a provider, retrying a failed request and handling an unavailable service.',
    stack: 'Java, Vert.x, etcd, ZooKeeper, Protobuf',
    link: 'https://github.com/CodeinMac/qrpc',
  },
  {
    id: 'flash-sale',
    title: 'Flash Sale',
    logo: 'amazon.png',
    reference: 'Amazon',
    description: 'An independent checkout prototype for Amazon-style limited-time deals. Shoppers can register, browse items and place an order during the sale window.',
    detail: 'I separated the storefront from the Spring Boot backend. The checkout flow checks the sale window and available inventory before accepting an order.',
    stack: 'Java, Spring Boot, Redis, MyBatis, MySQL',
    link: profile.github + '/Seckill-Mall',
  },
  {
    id: 'smart-parking',
    title: 'Smart Parking',
    logo: 'green-p.png',
    reference: 'Green P Parking',
    description: 'A campus parking system with a familiar Green P–style payment experience. Students and staff use digital permits, while visitors use a QR code.',
    detail: 'Our team connected gate access, live occupancy, permit renewals and visitor payments. The payment flow accounts for vouchers and outstanding tickets before a visitor leaves.',
    stack: 'Java, Maven, H2, Docker, Python tests',
  },
];

export const skillGroups = [
  { icon: 'code', title: 'Languages', skills: 'Java, Python, C++, TypeScript, JavaScript, SQL, HTML' },
  { icon: 'layers', title: 'Frameworks', skills: 'Spring Boot, Spring Framework, FastAPI, React, Apache Camel, Netty' },
  { icon: 'sparkles', title: 'AI engineering', skills: 'LangChain, LangGraph, RAG, semantic search, embedding pipelines, multi-agent systems, LLM output validation' },
  { icon: 'database', title: 'Data & messaging', skills: 'MySQL, PostgreSQL, Redis, Kafka, RabbitMQ, Elasticsearch, Apache Lucene' },
  { icon: 'cpu', title: 'Architecture', skills: 'Distributed systems, microservices, high concurrency, REST, gRPC, fault tolerance, ZooKeeper' },
  { icon: 'cloud', title: 'Cloud & delivery', skills: 'Docker, Kubernetes, OpenShift, AWS, Linux, CI/CD, GitHub Actions, Jenkins' },
  { icon: 'activity', title: 'Observability', skills: 'Grafana, Kibana, Logstash, ELK Stack, real-time monitoring' },
  { icon: 'tool', title: 'Tools & testing', skills: 'Git, Swagger, unit testing, A/B testing, Protobuf' },
];

export const education = [
  {
    school: 'McMaster University',
    logo: 'McMaster.png',
    degree: 'Master of Engineering, Computing & Software',
    date: 'Sep 2024 – Sep 2026',
    location: 'Hamilton, ON',
  },
  {
    school: 'Zhejiang University',
    logo: 'zhejiang.png',
    degree: 'Master of Engineering, Mechanical Engineering',
    date: 'Sep 2019 – Mar 2022',
    location: 'Hangzhou, China',
  },
  {
    school: 'Fuzhou University',
    logo: 'fzu.png',
    degree: 'Bachelor of Engineering, Mechanical Design, Manufacture & Automation',
    date: 'Sep 2015 – Jun 2019',
    location: 'Fuzhou, China',
  },
];

export const navSections = ['About', 'Experience', 'Projects', 'Skills', 'Education'];
