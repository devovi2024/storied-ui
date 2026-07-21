import {
  FiHome,
  FiServer,
  FiCode,
  FiDatabase,
  FiShield,
  FiZap,
  FiGrid,
  FiLayers,
  FiTrendingUp,
  FiBookOpen,
  FiStar,
  FiAward,
} from 'react-icons/fi';

export const ACTS_DATA = {
  overview: {
    id: 'overview',
    label: '📊 Overview',
    icon: FiHome,
    content: {
      title: '📊 API Development — Full Stack Mastery',
      description: 'Welcome to the ultimate API developer learning path. From the basics of what an API is, to advanced topics like microservices, Kubernetes, and contract-first design — this guide covers it all.',
      sections: [
        {
          title: "🎯 What You'll Learn",
          items: [
            'API fundamentals & the middleman concept',
            'HTTP methods & CRUD operations',
            'Databases, ORMs, and caching',
            'Security: JWT, bcrypt, CORS, RBAC',
            'Async patterns: queues, webhooks, SSE',
            'Containers: Docker & Kubernetes',
            'Microservices vs Monoliths',
            'Performance, observability & rate limiting',
            'Contract-first design & documentation',
          ],
        },
        {
          title: '🚀 How to Use This Guide',
          items: [
            'Click any Act in the sidebar to dive deep',
            'Toggle sections to explore details',
            'Copy code blocks with one click',
            'Use the scroll spy to track your progress',
          ],
        },
      ],
    },
  },
  act1: {
    id: 'act1',
    label: 'Act 1 · The Middleman',
    icon: FiServer,
    content: {
      title: '🌉 Act 1: What is API? The Middleman Concept',
      description: 'An API (Application Programming Interface) is a messenger that takes your request, tells a system what you want, and returns the response back to you. Think of it as a waiter in a restaurant — you tell the waiter what you want, they communicate with the kitchen (the system), and bring you your food (the response).',
      sections: [
        {
          title: '📌 Key Concepts',
          items: [
            'API = Interface between client and server',
            'Abstraction: hides complexity from the user',
            'Standardized communication protocol',
            'Enables integration between different systems',
          ],
        },
        {
          title: '🔧 Real-World Analogy',
          items: [
            '🍽️ Restaurant: You (client) → Waiter (API) → Kitchen (server) → Waiter → You',
            '🌐 Web API: Browser → HTTP Request → Server → HTTP Response → Browser',
          ],
        },
        {
          title: '📝 Example: REST API Request',
          code: `GET /api/users/123 HTTP/1.1
Host: example.com
Authorization: Bearer token123
Accept: application/json`,
          language: 'http',
        },
      ],
    },
  },
  act2: {
    id: 'act2',
    label: 'Act 2 · HTTP Methods',
    icon: FiCode,
    content: {
      title: '📨 Act 2: HTTP Methods (GET, POST, PUT, PATCH, DELETE)',
      description: 'HTTP methods define the type of action you want to perform on a resource. Each method has a specific purpose and semantics in RESTful API design.',
      sections: [
        {
          title: '🔍 GET — Retrieve Data',
          items: ['Read-only operation', 'No request body', 'Cachable', 'Idempotent (safe)'],
          code: `// Fetch user data
fetch('/api/users/123', { method: 'GET' })
  .then(res => res.json())
  .then(data => console.log(data));`,
          language: 'javascript',
        },
        {
          title: '📝 POST — Create Data',
          items: ['Create a new resource', 'Request body contains data', 'Not idempotent', 'Returns 201 Created'],
          code: `// Create a new user
fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alice', email: 'alice@dev.com' })
})
  .then(res => res.json())
  .then(data => console.log(data));`,
          language: 'javascript',
        },
        {
          title: '🔄 PUT — Update (Full)',
          items: ['Replace entire resource', 'Idempotent', 'Requires full representation', 'Returns 200 or 204'],
          code: `// Full update of user
fetch('/api/users/123', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alice Updated', email: 'alice.new@dev.com', age: 30 })
})
  .then(res => res.json())
  .then(data => console.log(data));`,
          language: 'javascript',
        },
        {
          title: '🔧 PATCH — Update (Partial)',
          items: ['Partial update', 'Not always idempotent', 'More efficient than PUT', 'Returns 200 or 204'],
          code: `// Partial update of user
fetch('/api/users/123', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ age: 31 })
})
  .then(res => res.json())
  .then(data => console.log(data));`,
          language: 'javascript',
        },
        {
          title: '🗑️ DELETE — Remove Data',
          items: ['Delete a resource', 'Idempotent', 'Often returns 204 No Content', 'Should be used with caution'],
          code: `// Delete a user
fetch('/api/users/123', {
  method: 'DELETE'
})
  .then(res => {
    if (res.status === 204) console.log('User deleted');
  });`,
          language: 'javascript',
        },
      ],
    },
  },
  act3: {
    id: 'act3',
    label: 'Act 3 · CRUD Operations',
    icon: FiDatabase,
    content: {
      title: '💾 Act 3: CRUD Operations',
      description: 'CRUD (Create, Read, Update, Delete) are the four basic operations for persistent storage. In REST APIs, they map directly to HTTP methods.',
      sections: [
        {
          title: '📋 CRUD ↔ HTTP Mapping',
          items: [
            'Create → POST → /api/resource',
            'Read → GET → /api/resource/{id}',
            'Update → PUT/PATCH → /api/resource/{id}',
            'Delete → DELETE → /api/resource/{id}',
          ],
        },
        {
          title: '🗄️ Database Example (SQL)',
          code: `-- Create (INSERT)
INSERT INTO users (name, email) VALUES ('Alice', 'alice@dev.com');
-- Read (SELECT)
SELECT * FROM users WHERE id = 123;
-- Update (UPDATE)
UPDATE users SET name = 'Alice Updated' WHERE id = 123;
-- Delete (DELETE)
DELETE FROM users WHERE id = 123;`,
          language: 'sql',
        },
        {
          title: '📦 MongoDB Example (NoSQL)',
          code: `// Create
db.users.insertOne({ name: 'Alice', email: 'alice@dev.com' })
// Read
db.users.findOne({ _id: ObjectId('123') })
// Update
db.users.updateOne(
  { _id: ObjectId('123') },
  { $set: { name: 'Alice Updated' } }
)
// Delete
db.users.deleteOne({ _id: ObjectId('123') })`,
          language: 'javascript',
        },
      ],
    },
  },
  act4: {
    id: 'act4',
    label: 'Act 4 · Status Codes & JSON',
    icon: FiGrid,
    content: {
      title: '📡 Act 4: HTTP Status Codes & JSON',
      description: 'HTTP status codes indicate the result of a request. JSON (JavaScript Object Notation) is the most common data format for APIs.',
      sections: [
        {
          title: '📊 Status Code Categories',
          items: [
            '1xx — Informational (100-199)',
            '2xx — Success (200-299)',
            '3xx — Redirection (300-399)',
            '4xx — Client Error (400-499)',
            '5xx — Server Error (500-599)',
          ],
        },
        {
          title: '✅ Common 2xx Success Codes',
          items: ['200 OK — Standard success', '201 Created — Resource created', '204 No Content — Success, no body'],
        },
        {
          title: '❌ Common 4xx Client Errors',
          items: [
            '400 Bad Request — Invalid input',
            '401 Unauthorized — Missing auth',
            '403 Forbidden — Not allowed',
            '404 Not Found — Resource missing',
            '422 Unprocessable Entity — Validation failed',
          ],
        },
        {
          title: '💥 Common 5xx Server Errors',
          items: [
            '500 Internal Server Error — Generic server error',
            '502 Bad Gateway — Upstream error',
            '503 Service Unavailable — Overloaded/down',
          ],
        },
        {
          title: '📦 JSON Example',
          code: `{
  "id": 123,
  "name": "Alice",
  "email": "alice@dev.com",
  "age": 30,
  "isActive": true,
  "roles": ["user", "admin"],
  "createdAt": "2026-07-15T10:30:00Z"
}`,
          language: 'json',
        },
      ],
    },
  },
  act5: {
    id: 'act5',
    label: 'Act 5 · SQL, NoSQL, Redis, ORM',
    icon: FiDatabase,
    content: {
      title: '🗃️ Act 5: SQL, NoSQL, Redis, ORM/ODM',
      description: 'Databases are the backbone of most APIs. Understanding the trade-offs between SQL and NoSQL, and using ORMs/ODMs effectively, is crucial.',
      sections: [
        {
          title: '📊 SQL (Relational) Databases',
          items: [
            'Structured, schema-based',
            'ACID transactions',
            'Examples: PostgreSQL, MySQL, SQLite',
            'Best for: financial, e-commerce, any structured data',
          ],
        },
        {
          title: '📄 NoSQL (Non-Relational) Databases',
          items: [
            'Flexible schema, document-based',
            'BASE properties (Basically Available, Soft state, Eventual consistency)',
            'Examples: MongoDB, Cassandra, DynamoDB',
            'Best for: high-volume, unstructured, rapid iteration',
          ],
        },
        {
          title: '⚡ Redis (In-Memory Cache)',
          items: [
            'Ultra-fast key-value store',
            'Used for caching, rate limiting, session storage',
            'Supports pub/sub, queues, and more',
          ],
          code: `// Redis example (Node.js)
const redis = require('redis');
const client = redis.createClient();
// Set a key
await client.set('user:123', JSON.stringify({ name: 'Alice' }));
// Get a key
const user = await client.get('user:123');
// Expire in 60 seconds
await client.expire('user:123', 60);`,
          language: 'javascript',
        },
        {
          title: '🔗 ORM / ODM (Object-Relational Mapping)',
          items: [
            'ORM: Maps objects to relational DB tables (Sequelize, TypeORM, Prisma)',
            'ODM: Maps objects to document DBs (Mongoose for MongoDB)',
            'Benefits: type safety, migrations, easier queries',
          ],
          code: `// Prisma ORM example
const user = await prisma.user.create({
  data: {
    name: 'Alice',
    email: 'alice@dev.com',
    posts: {
      create: [{ title: 'Hello World' }]
    }
  },
  include: { posts: true }
});`,
          language: 'javascript',
        },
      ],
    },
  },
  act6: {
    id: 'act6',
    label: 'Act 6 · Auth & Security',
    icon: FiShield,
    content: {
      title: '🔐 Act 6: bcrypt, JWT, RBAC, CORS',
      description: 'Security is paramount in API development. Learn how to hash passwords, issue tokens, control access, and handle cross-origin requests.',
      sections: [
        {
          title: '🔑 bcrypt — Password Hashing',
          items: [
            'One-way hashing with salt',
            'Protects against rainbow table attacks',
            'Computationally expensive (configurable rounds)',
          ],
          code: `// bcrypt example (Node.js)
const bcrypt = require('bcrypt');
const saltRounds = 10;
// Hash a password
const hash = await bcrypt.hash('mySecurePass123', saltRounds);
// Compare a password
const isMatch = await bcrypt.compare('mySecurePass123', hash);`,
          language: 'javascript',
        },
        {
          title: '🎫 JWT — JSON Web Tokens',
          items: [
            'Stateless authentication',
            'Contains: Header, Payload, Signature',
            'Signed with a secret or public/private key',
            'Use HTTP-only cookies or Authorization header',
          ],
          code: `// JWT creation & verification (Node.js)
const jwt = require('jsonwebtoken');
// Create token
const token = jwt.sign(
  { userId: 123, role: 'admin' },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);
// Verify token
const decoded = jwt.verify(token, process.env.JWT_SECRET);
console.log(decoded.userId); // 123`,
          language: 'javascript',
        },
        {
          title: '👥 RBAC — Role-Based Access Control',
          items: [
            'Users have roles (admin, editor, viewer)',
            'Roles have permissions',
            'Middleware checks permissions on each request',
          ],
          code: `// RBAC middleware example
const authorize = (roles) => {
  return (req, res, next) => {
    const userRole = req.user.role;
    if (!roles.includes(userRole)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};
// Usage
app.delete('/api/users/:id', authorize(['admin']), deleteUser);`,
          language: 'javascript',
        },
        {
          title: '🌐 CORS — Cross-Origin Resource Sharing',
          items: [
            'Browser security policy',
            'Allows servers to specify which origins can access resources',
            'Preflight requests (OPTIONS) for non-simple requests',
          ],
          code: `// CORS setup (Express)
const cors = require('cors');
app.use(cors({
  origin: 'https://my-frontend.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));`,
          language: 'javascript',
        },
      ],
    },
  },
  act7: {
    id: 'act7',
    label: 'Act 7 · Async & Events',
    icon: FiZap,
    content: {
      title: '⏳ Act 7: Synchronous vs Async, Message Queues, Webhooks, SSE',
      description: 'Modern APIs handle operations asynchronously to improve performance and scalability. Learn the patterns that power real-time and event-driven systems.',
      sections: [
        {
          title: '🔄 Sync vs Async',
          items: [
            'Sync: Blocking, wait for response',
            'Async: Non-blocking, callback/promise',
            'Async is essential for I/O operations, scaling',
          ],
        },
        {
          title: '📨 Message Queues (RabbitMQ, Kafka, SQS)',
          items: [
            'Decouple producers and consumers',
            'Buffering, load leveling, retries',
            'Use cases: email sending, image processing, order fulfillment',
          ],
          code: `// BullMQ (Redis-based) example
const Queue = require('bull');
const emailQueue = new Queue('email', 'redis://localhost:6379');
// Add a job
await emailQueue.add('send', {
  to: 'user@example.com',
  subject: 'Welcome!',
  body: 'Hello...'
});
// Process jobs
emailQueue.process('send', async (job) => {
  await sendEmail(job.data);
});`,
          language: 'javascript',
        },
        {
          title: '🔔 Webhooks',
          items: [
            'Server-to-server callbacks',
            'Event-driven, real-time',
            'Used for: payment processing, CI/CD, CRM integrations',
          ],
          code: `// Webhook handler (Express)
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), (req, res) => {
  const event = req.body;
  switch (event.type) {
    case 'payment_intent.succeeded':
      handlePaymentSuccess(event.data.object);
      break;
    default:
      console.log('Unhandled event', event.type);
  }
  res.sendStatus(200);
});`,
          language: 'javascript',
        },
        {
          title: '📡 SSE — Server-Sent Events',
          items: [
            'One-way, server → client',
            'Over HTTP (EventSource API)',
            'Used for: live feeds, notifications, stock tickers',
          ],
          code: `// SSE server (Node.js)
app.get('/events', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  });
  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: Date.now() })}\\n\\n\`);
  }, 1000);
  req.on('close', () => clearInterval(interval));
});`,
          language: 'javascript',
        },
      ],
    },
  },
  act8: {
    id: 'act8',
    label: 'Act 8 · Docker & Kubernetes',
    icon: FiServer,
    content: {
      title: '🐳 Act 8: Docker, Docker Compose, Kubernetes',
      description: 'Containerization and orchestration are essential for modern API deployment. Docker packages your app with dependencies, and Kubernetes manages clusters of containers.',
      sections: [
        {
          title: '📦 Docker — Containerization',
          items: [
            'Package app + dependencies into a container',
            'Runs consistently across environments',
            'Lightweight, fast, isolated',
          ],
          code: `# Dockerfile for Node.js API
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]`,
          language: 'dockerfile',
        },
        {
          title: '🧩 Docker Compose — Multi-Container',
          items: [
            'Define and run multiple containers',
            'Useful for: app + database + cache + queue',
            'Single command: docker-compose up',
          ],
          code: `# docker-compose.yml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - db
      - redis
  db:
    image: postgres:15
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
  redis:
    image: redis:7`,
          language: 'yaml',
        },
        {
          title: '☸️ Kubernetes — Orchestration',
          items: [
            'Manage containerized applications at scale',
            'Auto-scaling, self-healing, rolling updates',
            'Components: Pods, Services, Deployments, Ingress',
          ],
          code: `# Kubernetes Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
      - name: api
        image: myregistry/api:latest
        ports:
        - containerPort: 3000`,
          language: 'yaml',
        },
      ],
    },
  },
  act9: {
    id: 'act9',
    label: 'Act 9 · Architecture & Perf',
    icon: FiLayers,
    content: {
      title: '🏗️ Act 9: Monolith vs Microservices, API Gateway, Observability, Rate Limiting, Caching, Performance Optimization',
      description: 'Architecture choices define how your API scales and evolves. From monolithic simplicity to microservices flexibility, each pattern has trade-offs.',
      sections: [
        {
          title: '🏛️ Monolith vs Microservices',
          items: [
            'Monolith: Single codebase, simpler deployment, tight coupling',
            'Microservices: Independent services, scalability, complexity',
            'Choose based on team size, scale, and domain complexity',
          ],
        },
        {
          title: '🚪 API Gateway',
          items: [
            'Single entry point for clients',
            'Handles: routing, auth, rate limiting, caching',
            'Tools: Kong, NGINX, AWS API Gateway, Traefik',
          ],
        },
        {
          title: '🔍 Observability (Logs, Metrics, Traces)',
          items: [
            'Logs: structured logging (JSON)',
            'Metrics: Prometheus, Grafana (latency, error rate, throughput)',
            'Traces: Distributed tracing (Jaeger, Zipkin)',
          ],
        },
        {
          title: '🚦 Rate Limiting',
          items: [
            'Prevent abuse and ensure fair usage',
            'Algorithms: Token Bucket, Leaky Bucket, Fixed Window',
            'Use Redis for distributed rate limiting',
          ],
          code: `// Rate limiting with express-rate-limit
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests, please try again later.'
});
app.use('/api', limiter);`,
          language: 'javascript',
        },
        {
          title: '⚡ Caching Strategies',
          items: [
            'Redis / Memcached for in-memory caching',
            'CDN for static assets',
            'Cache headers: Cache-Control, ETag',
            'Patterns: Cache-Aside, Write-Through, Write-Behind',
          ],
        },
        {
          title: '📈 Performance Optimization',
          items: [
            'Database indexing',
            'Connection pooling',
            'Gzip compression',
            'Pagination & filtering',
            'Use HTTP/2 or HTTP/3',
          ],
        },
      ],
    },
  },
  act10: {
    id: 'act10',
    label: 'Act 10 · Design & Docs',
    icon: FiBookOpen,
    content: {
      title: '📐 Act 10: Contract-First Design, Backward Compatibility, Documentation, Input Validation, Logging',
      description: "Great APIs are designed with the consumer in mind. Contract-first, comprehensive docs, and robust validation lead to better developer experiences.",
      sections: [
        {
          title: '📝 Contract-First Design',
          items: [
            'Define the API contract before coding',
            'Use OpenAPI (Swagger) or AsyncAPI',
            'Generates: docs, client SDKs, server stubs',
          ],
          code: `# OpenAPI 3.0.0 snippet
openapi: 3.0.0
info:
  title: User API
  version: 1.0.0
paths:
  /users/{id}:
    get:
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      responses:
        '200':
          description: User found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/User'`,
          language: 'yaml',
        },
        {
          title: '🔄 Backward Compatibility',
          items: [
            'Never remove or rename fields',
            'Add fields as optional',
            'Use versioning (URL, header, or query param)',
            'Deprecate with grace period',
          ],
        },
        {
          title: '📖 Documentation (Swagger UI, Redoc)',
          items: [
            'Interactive docs from OpenAPI',
            'Include: endpoints, schemas, examples, auth',
            'Keep docs in sync with code',
          ],
        },
        {
          title: '✅ Input Validation',
          items: [
            'Validate all inputs (body, query, params)',
            'Use Zod, Joi, or class-validator',
            'Sanitize to prevent injection attacks',
          ],
          code: `// Zod validation example
const { z } = require('zod');
const userSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  age: z.number().int().positive().optional()
});
// Validate request body
try {
  const validated = userSchema.parse(req.body);
  // proceed
} catch (err) {
  res.status(400).json({ errors: err.errors });
}`,
          language: 'javascript',
        },
        {
          title: '📋 Structured Logging',
          items: [
            'Log in JSON format for easy parsing',
            'Include: request ID, user ID, method, path, status, latency',
            'Tools: Winston, Pino, Morgan',
          ],
          code: `// Structured logging with Pino
const pino = require('pino');
const logger = pino({
  level: 'info',
  formatters: {
    level: (label) => ({ level: label })
  }
});
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    logger.info({
      method: req.method,
      path: req.path,
      status: res.statusCode,
      latency: Date.now() - start,
      reqId: req.id
    });
  });
  next();
});`,
          language: 'javascript',
        },
      ],
    },
  },
  act11: {
    id: 'act11',
    label: 'Act 11 · 5 Must-Know Topics',
    icon: FiStar,
    content: {
      title: '🌟 Act 11: The 5 Must-Know Topics for Every API Developer',
      description: "These five topics are the cornerstone of professional API development. Master these, and you'll be prepared for most real-world challenges.",
      sections: [
        {
          title: '1️⃣ HTTP & REST Fundamentals',
          items: [
            'Methods, status codes, headers, and body',
            'RESTful principles (stateless, resource-based, HATEOAS)',
            'Idempotency and safety',
          ],
        },
        {
          title: '2️⃣ Authentication & Authorization',
          items: ['JWT, OAuth2, OpenID Connect', 'Role-Based Access Control (RBAC)', 'API keys and rate limiting'],
        },
        {
          title: '3️⃣ Data Persistence & ORMs',
          items: [
            'SQL vs NoSQL trade-offs',
            'Database indexing for performance',
            'ORM/ODM usage (Prisma, Mongoose, TypeORM)',
          ],
        },
        {
          title: '4️⃣ Error Handling & Observability',
          items: ['Structured error responses', 'Logging, metrics, and tracing', 'Monitoring and alerting'],
        },
        {
          title: '5️⃣ API Design & Documentation',
          items: ['OpenAPI / Swagger', 'Versioning and backward compatibility', 'Developer experience (DX)'],
        },
      ],
    },
  },
  act12: {
    id: 'act12',
    label: 'Act 12 · Grand Finale 🎆',
    icon: FiAward,
    content: {
      title: '🎆 Act 12: The Grand Finale — Full Stack API Developer',
      description: "You've journeyed through the entire API development lifecycle. From the middleman concept to microservices, from JWT to Kubernetes — you now have a holistic understanding of what it takes to build production-grade APIs.",
      sections: [
        {
          title: '🧠 Key Takeaways',
          items: [
            'APIs are the glue of modern software',
            'Security, performance, and design are non-negotiable',
            'Containerization and orchestration enable scale',
            'Observability is critical for reliability',
            'Great documentation is a feature',
          ],
        },
        {
          title: '🚀 Next Steps',
          items: [
            'Build a real API project using the concepts learned',
            'Contribute to open-source API projects',
            'Learn about GraphQL and gRPC as alternatives to REST',
            'Explore serverless architectures (AWS Lambda, Cloudflare Workers)',
          ],
        },
        {
          title: '🎯 Final Challenge',
          items: [
            'Design and build a full-stack API with:',
            '- RESTful endpoints with proper HTTP methods',
            '- JWT authentication with RBAC',
            '- PostgreSQL database with Prisma ORM',
            '- Redis caching with rate limiting',
            '- Docker + Kubernetes deployment',
            '- OpenAPI documentation with Swagger UI',
            '- Structured logging and metrics',
          ],
        },
        {
          title: '📚 Resources',
          items: [
            'MDN Web Docs — HTTP & REST',
            'OpenAPI Specification',
            '12-Factor App Methodology',
            'Kubernetes Documentation',
            'OWASP API Security Top 10',
          ],
        },
      ],
    },
  },
};