import parkingDiagram from './assets/img/parking.jpg';

export const profile = {
  name: 'Ryan Fang',
  location: 'Toronto, ON',
  linkedin: 'https://www.linkedin.com/in/ziyang-fang/',
  github: 'https://github.com/FangZiyang',
  intro: 'I build backend services and AI infrastructure, with a focus on distributed systems and reliability at scale.',
};

export const currentRole = {
  company: 'LoopX',
  role: 'Software Developer',
  logo: 'loopx.svg',
};

const diagram = (file, caption) => ({
  src: process.env.PUBLIC_URL + '/images/' + file + '.png',
  caption,
});

export const experiences = [
  {
    company: 'Royal Bank of Canada',
    logo: 'rbc.png',
    role: 'Site Reliability Engineering Co-op',
    date: 'Sep 2025 – Apr 2026',
    location: 'Toronto, ON',
    work: [
      {
        title: 'GAIA AI platform',
        bullets: [
          'Helped build memory and recovery features for long-running AI agents using Redis and LangGraph, so agents could resume multi-step tasks after interruptions.',
          'Used Elasticsearch to catch syntax and structural errors in model responses and added Grafana dashboards to track failures, task volume and success rates.',
          'Migrated CI/CD workflows from Jenkins to GitHub Actions.',
        ],
        stack: 'Python, LangGraph, LangChain, Redis, Elasticsearch, Grafana',
        diagrams: [diagram('rbc', 'Illustration of the GAIA interface and monitoring dashboard')],
      },
    ],
  },
  {
    company: 'City of Toronto',
    logo: 'city.jpg',
    role: 'Software Engineer Co-op',
    date: 'May 2025 – Sep 2025',
    location: 'Toronto, ON',
    work: [
      {
        title: 'Enterprise integration',
        bullets: [
          'Connected legacy and modern municipal systems through reusable Apache Camel routes.',
          'Built infrastructure for semantic search and retrieval-augmented generation using Spring Boot and Apache Lucene.',
          'Added embedding pipelines, real-time monitoring and automated configuration checks for model deployments.',
        ],
        stack: 'Java, Spring Boot, Apache Camel, Apache Lucene, Redis, REST APIs',
      },
    ],
  },
  {
    company: 'Meituan',
    logo: 'meituan.png',
    role: 'Software Engineer (L5)',
    date: 'Jul 2022 – Jul 2023',
    location: 'Beijing, China',
    work: [
      {
        title: 'Product list service',
        bullets: [
          'Optimized the service to handle 57,000 queries per second at peak load while keeping response times under 120 ms.',
          'Unified how products appear across more than 30 service interfaces.',
          'Replaced three days of manual configuration with dynamic rules for filtering, pricing and promotions.',
        ],
        stack: 'Java, Spring Boot, Redis, MySQL, RPC',
        diagrams: [
          diagram('meituan-product-1', 'Product cards and display rules'),
          diagram('meituan-product-2', 'Product list service architecture'),
        ],
      },
      {
        title: 'Flash sale service',
        bullets: [
          'Used Redis to serve fallback content so shoppers could still see the page during traffic spikes.',
          'Added A/B tests, configurable carousels and countdown timers for promotions.',
          'Coordinated requests to downstream services to prioritize in-stock items with active discounts.',
        ],
        stack: 'Java, Spring Boot, Redis',
        diagrams: [diagram('meituan-flashsale', 'Flash sale page and aggregation service')],
      },
    ],
  },
];

export const projects = [
  {
    title: 'QRPC',
    logo: 'grpc.svg',
    reference: 'gRPC',
    description: 'Like Google’s gRPC, my Java framework lets an app call a function on another server as if it were local.',
    stack: 'Java, ZooKeeper, Netty, Protobuf',
    flow: [
      ['Discover', 'A client looks up available service providers in ZooKeeper.'],
      ['Route', 'The load balancer selects a provider. The client encodes the request with Protobuf, Kryo or XML.'],
      ['Call', 'Netty transports the request and response. A retry policy handles failed calls.'],
    ],
    diagrams: [
      diagram('qrpc-1', 'QRPC framework overview'),
      diagram('qrpc-2', 'Client, registry and provider components'),
      diagram('qrpc-3', 'Lifecycle of a single RPC call'),
    ],
  },
  {
    title: 'Flash Sale',
    logo: 'amazon.png',
    reference: 'Amazon',
    description: 'A checkout prototype for Amazon-style flash sales. It limits incoming requests and tracks available stock in Redis.',
    stack: 'Java, Spring Boot, Redis, RabbitMQ',
    flow: [
      ['Browse', 'Shoppers can browse products and check the countdown before a sale starts.'],
      ['Limit demand', 'Rate limits keep a rush of checkout requests from overwhelming the service.'],
      ['Check stock', 'Redis tracks available inventory as shoppers compete for a limited number of items.'],
    ],
    link: profile.github + '/Seckill-Mall',
  },
  {
    title: 'Smart Parking',
    logo: 'green-p.png',
    reference: 'Green P Parking',
    description: 'A parking app modeled on Toronto’s Green P experience. Drivers can find a space, reserve it and pay in one place.',
    stack: 'Java, Spring Boot, MySQL, Redis',
    flow: [
      ['Find a space', 'Drivers check live parking availability before choosing a spot.'],
      ['Reserve', 'Reservations and permits connect the driver to the gate access system.'],
      ['Pay', 'The payment service handles parking charges and voucher redemption.'],
    ],
    diagrams: [{ src: parkingDiagram, caption: 'Parking access, permits and payments' }],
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
