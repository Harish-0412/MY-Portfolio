export interface Project {
  slug: string;
  title: string;
  category: string;
  status: string;
  date?: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  tags: string[];
  repositoryUrl?: string;
  live?: { label: string; url: string };
  evidence?: { label: string; path: string };
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Achievement {
  title: string;
  rank: string;
  description: string;
}

export interface Credential {
  id: string;
  provider: string;
  title: string;
  description: string;
  skills: string[];
  concepts: { title: string; description: string }[];
  file: string;
  url: string;
  previewUrl: string;
  sourceUrl?: string;
  issuedOn?: string;
  expiresOn?: string;
  credentialId?: string;
}

const baseUrl = import.meta.env.BASE_URL;
const github = "https://github.com/Harish-0412";

export const identity = {
  name: "Harish Karthikeyan",
  role: "Software engineer",
  email: "harishkarthikeyan724@gmail.com",
  github,
  linkedin: "https://www.linkedin.com/in/harish0412/",
  resume: `${baseUrl}Harish-Karthikeyan-Resume.pdf`,
  avatar: `${baseUrl}${encodeURIComponent("Sunlit Portrait at the Mural Window.png")}`,
};

export const projects: Project[] = [
  {
    slug: "odysseus-afk",
    title: "Odysseus AFK",
    category: "Developer tools",
    status: "Live app",
    date: "Aug – Sep 2026",
    summary: "Developers can approve a coding agent’s next command from their phone. The code runs on their computer, and unanswered requests expire.",
    challenge:
      "An agent finishes a change and asks for permission to push. You’ve stepped away from your desk. How can you review the request without giving the agent blanket approval?",
    approach:
      "I built a local gateway that streams activity over WebSockets to a dashboard. Each agent adapter translates its own approval requests into a shared format, so developers can review commands from different tools in one place.",
    outcome:
      "A remembered approval applies only to the command and scope you chose. Unanswered requests expire and are denied. A September test run passed 860 backend tests, 31 web tests and all 11 end-to-end smoke checks.",
    tags: ["TypeScript", "Node.js", "WebSockets", "Next.js", "Docker"],
    repositoryUrl: `${github}/cross-vendor-AFK-control-plane`,
    live: { label: "View site", url: "https://cross-vendor-afk-control-plane.vercel.app/" },
    evidence: { label: "See the test results", path: "docs/PROJECT_STATUS_AND_REMAINING_WORK.md" },
  },
  {
    slug: "recoup-b2b",
    title: "Recoup",
    category: "Applied AI",
    status: "Sandbox demo",
    date: "Sep 2026",
    summary: "Recoup ranks overdue invoices and pauses reminders when a customer promises to pay. I tested the ranking on 600 synthetic invoices.",
    challenge:
      "A customer says they’ll pay on Friday. A reminder on Thursday risks losing their trust. A finance team with hundreds of open invoices needs a way to remember every promise.",
    approach:
      "I built a scoring service to rank invoices by expected recovery value. Separate rules cap discounts and contact frequency, pause outreach until the promised date, and route exceptions to a person. Razorpay webhooks confirm settlement.",
    outcome:
      "On 600 synthetic invoices, the calibrated logistic regression model achieved a ranking AUC of 0.709, compared with 0.667 for the rules baseline. The demo uses simulated invoices and test payments.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Razorpay"],
    repositoryUrl: `${github}/Recoup-Autonomous-B2B-Receivables-Promise-to-Pay-Agent`,
    live: { label: "Try demo", url: "https://recoup-b2b.vercel.app" },
    evidence: { label: "Read the evaluation", path: "docs/evaluation_report.md" },
  },
  {
    slug: "heimdall",
    title: "Heimdall",
    category: "Infrastructure",
    status: "In development",
    date: "Oct – Dec 2026",
    summary: "Each pull request gets its own Kubernetes preview. I tested two builds side by side and removed one while the other kept running.",
    challenge:
      "Two reviewers are testing different branches. If one deploys to a shared staging server, the other loses the exact build they were reviewing.",
    approach:
      "Heimdall connects a GitHub App to a Go control plane. Each preview runs in its own Kubernetes namespace. An approval belongs to a specific commit, so a late build can’t quietly replace the version under review.",
    outcome:
      "In a test cluster, two real pull requests ran side by side. Updating one replaced only its preview. Closing it removed its namespace while the other kept serving the original build.",
    tags: ["Go", "Kubernetes", "GitHub Actions", "PostgreSQL", "Docker"],
    repositoryUrl: `${github}/Heimdall`,
    live: {label: "Visit", url:"https://heimdall-previews.netlify.app/"},
    evidence: { label: "Read the acceptance test", path: "docs/p6-live-acceptance.md" },
  },
  {
    slug: "my-connect",
    title: "MY CONNECT",
    category: "Full-stack development",
    status: "Live site",
    date: "Dec 2026",
    summary: "A Laravel CRM keeps customer records separate by branch, even when two teams save the same phone number.",
    challenge:
      "Customers can contact multiple branches, and staff can move between teams. A shared directory needs to preserve the history of a call while limiting who can read its notes.",
    approach:
      "A Laravel API scopes enquiries to the current branch, team and assignee. It encrypts phone numbers and keeps a separate private index for matching them. The Next.js workspace uses the same visibility rules for profiles, timelines and dashboards.",
    outcome:
      "The feature tests cover two branches registering the same phone number independently. They also check that employees see only their assigned enquiries and notes when a customer has multiple leads.",
    tags: ["Laravel", "Next.js", "MySQL", "PHP", "Redis"],
    repositoryUrl: `${github}/MY-CONNECT-WebApplication`,
    live: { label: "View site", url: "https://my-connect-web.vercel.app/welcome" },
    evidence: { label: "See the branch access tests", path: "api/tests/Feature/BranchCrmTest.php" },
  },
];

export const experience = [
  {
    role: "MLOps & AI Intern",
    organization: "Aptitude Guru Private Limited",
    dates: "May – Jun 2026",
    description:
      "I built a healthcare application that retrieves relevant medical context before generating a response. I added checks on the output and deployed the service in Docker with FastAPI, Ollama and Qdrant.",
  },
  {
    role: "Deep Learning Research Intern",
    organization: "National Institute of Technology Tiruchirappalli",
    dates: "Dec 2025 – Jan 2026",
    description:
      "I paired LLaMA with a knowledge graph to study how language models connect ideas across a paragraph. I built the data preparation and evaluation pipelines for the experiments.",
  },
];

export const education = {
  degree: "B.E. in Computer Science and Engineering",
  specialization: "Artificial Intelligence and Machine Learning",
  school: "Sri Eshwar College of Engineering, Coimbatore",
  graduationMonth: "July",
  graduationYear: 2028,
};

export const capabilities: Capability[] = [
  {
    id: "engineering",
    title: "Full-stack engineering",
    description: "From the live agent dashboard in Odysseus to the branch-level access rules in MY CONNECT.",
    skills: ["TypeScript", "React", "Next.js", "Node.js", "WebSockets", "Laravel", "MySQL", "PostgreSQL"],
  },
  {
    id: "intelligence",
    title: "Applied AI & retrieval",
    description: "Ranking invoices in Recoup and giving language models access to structured knowledge at NIT Trichy.",
    skills: ["Python", "FastAPI", "Machine learning", "RAG", "Knowledge graphs", "Qdrant", "Model evaluation"],
  },
  {
    id: "infrastructure",
    title: "Developer infrastructure",
    description: "Isolating preview environments in Heimdall and deploying a retrieval service at Aptitude Guru.",
    skills: ["Go", "Kubernetes", "Docker", "GitHub Actions", "Redis", "Linux"],
  },
];

export const achievements: Achievement[] = [
  {
    title: "SiteFix Competition",
    rank: "3rd place",
    description:
      "Developed innovative technical solutions and secured a podium finish among competing teams.",
  },
  {
    title: "NIT Technical Paper Presentation",
    rank: "2nd place",
    description:
      "Presented research-oriented technical concepts in a national-level academic competition.",
  },
  {
    title: "Design Thinking Project Expo",
    rank: "3rd place",
    description:
      "Recognized for innovative problem-solving and product ideation.",
  },
  {
    title: "NIT National Hackathon",
    rank: "Top 10 finalist",
    description:
      "Selected among the top-performing teams from a competitive participant pool.",
  },
  {
    title: "Amrita Vishwa Vidyapeetham Hackathon",
    rank: "Top 10 finalist",
    description:
      "Built and presented a complete technical solution under strict competition timelines.",
  },
  {
    title: "Additional Hackathons",
    rank: "5+ participations",
    description:
      "Worked on AI, software engineering, and innovation challenges in multidisciplinary teams.",
  },
];

const credentialRecords: Omit<Credential, "url" | "previewUrl">[] = [
  {
    id: "aws",
    provider: "Amazon Web Services",
    title: "AWS Certified AI Practitioner",
    description:
      "A foundational certification connecting AI and machine learning concepts with practical AWS use cases. It covers how to choose AI services, apply foundation models, and evaluate responsible, secure approaches to AI adoption.",
    skills: [
      "Generative AI Concepts",
      "AWS AI/ML Services",
      "Security and Compliance",
      "Machine Learning Foundations",
    ],
    concepts: [
      {
        title: "AI and machine learning foundations",
        description:
          "Understand training, inference, common learning approaches, and the AI/ML development lifecycle.",
      },
      {
        title: "Generative AI",
        description:
          "Explain foundation models, their capabilities and limitations, and suitable business use cases.",
      },
      {
        title: "AWS AI services",
        description:
          "Recognize the roles of Amazon Bedrock, SageMaker AI, and managed AWS AI services in a solution.",
      },
      {
        title: "Foundation model applications",
        description:
          "Compare prompt engineering, retrieval-augmented generation, and model customization approaches.",
      },
      {
        title: "Responsible AI and governance",
        description:
          "Assess fairness, transparency, privacy, access controls, and compliance considerations for AI systems.",
      },
    ],
    file: "AWS Certified AI Practitioner certificate.pdf",
    issuedOn: "July 11, 2026",
    expiresOn: "July 11, 2029",
    credentialId: "25ff54d8dbbf49ce9afb1efa05bd232b",
    sourceUrl:
      "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01.html",
  },
  {
    id: "github",
    provider: "Microsoft",
    title: "GitHub Foundations",
    description:
      "A certification in the foundations of collaborative development with Git and GitHub. It covers organizing repositories, reviewing changes, tracking work, and understanding the platform's automation and security features.",
    skills: [
      "Version Control",
      "GitHub Actions",
      "Collaboration",
      "Repository Management",
    ],
    concepts: [
      {
        title: "Git and GitHub Flow",
        description:
          "Understand commits, branches, remotes, and the workflow for proposing and merging changes.",
      },
      {
        title: "Repository organization",
        description:
          "Maintain project files, README documentation, licenses, and contribution guidelines.",
      },
      {
        title: "Collaboration and code review",
        description:
          "Use issues, pull requests, discussions, and Markdown to communicate and review work.",
      },
      {
        title: "Project management",
        description:
          "Organize tasks using GitHub Projects, labels, milestones, and assignments.",
      },
      {
        title: "Modern development tools",
        description:
          "Understand the purposes of GitHub Actions, Copilot, Codespaces, and browser-based development.",
      },
      {
        title: "Security and community",
        description:
          "Recognize account protection, repository permissions, branch protection, and open-source contribution practices.",
      },
    ],
    file: "GitHub Foundations.pdf",
    issuedOn: "June 27, 2026",
    expiresOn: "June 28, 2028",
    credentialId: "12AA427F9ED6358E",
    sourceUrl:
      "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900",
  },
  {
    id: "ml",
    provider: "DeepLearning.AI & Stanford",
    title: "Machine Learning Specialization",
    description:
      "A three-course foundation in machine learning from DeepLearning.AI and Stanford Online. It connects the mathematics of learning algorithms with Python implementations, practical model evaluation, and recommendation and decision-making systems.",
    skills: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Neural Networks",
      "Recommender Systems",
    ],
    concepts: [
      {
        title: "Regression and classification",
        description:
          "Build supervised models with linear and logistic regression, gradient descent, and regularization.",
      },
      {
        title: "Neural networks and tree ensembles",
        description:
          "Train neural networks for classification and apply decision trees, random forests, and boosted trees.",
      },
      {
        title: "Model evaluation",
        description:
          "Diagnose bias and variance, evaluate generalization, and use data-centric improvements.",
      },
      {
        title: "Unsupervised learning",
        description:
          "Apply clustering and anomaly detection to discover patterns in unlabeled data.",
      },
      {
        title: "Recommender systems",
        description:
          "Use collaborative filtering and content-based methods to personalize recommendations.",
      },
      {
        title: "Reinforcement learning foundations",
        description:
          "Understand rewards, state-action values, and the basics of learning a decision policy.",
      },
    ],
    file: "Machine Learning Spl.pdf",
    issuedOn: "April 3, 2026",
    sourceUrl: "https://www.deeplearning.ai/specializations/machine-learning",
  },
  {
    id: "prompt",
    provider: "Google",
    title: "Google Prompting Essentials",
    description:
      "A practical certificate in giving generative AI clear, useful instructions. It covers a repeatable prompting framework, iterative refinement, and reusable workflows for everyday tasks, data analysis, and presentations.",
    skills: [
      "Prompt Design",
      "Iterative Refinement",
      "Multimodal Prompting",
      "Prompt Chaining",
    ],
    concepts: [
      {
        title: "Structured prompt design",
        description:
          "Use a five-step framework to describe a task, provide context, and evaluate the result.",
      },
      {
        title: "Iteration and evaluation",
        description:
          "Refine instructions and assess responses to improve relevance and usefulness.",
      },
      {
        title: "Examples and multimodal inputs",
        description:
          "Guide outputs with few-shot examples and combine text with other input formats.",
      },
      {
        title: "Workplace applications",
        description:
          "Apply prompting to summarization, content creation, data analysis, and presentation planning.",
      },
      {
        title: "Reusable AI workflows",
        description:
          "Build a prompt library, chain tasks, and use meta-prompting or role-play for feedback.",
      },
    ],
    file: "Google Prompt Engineering.pdf",
    issuedOn: "June 7, 2026",
    sourceUrl: "https://grow.google/intl/en_sg/prompting-essentials/",
  },
  {
    id: "mcp",
    provider: "IBM",
    title: "Build AI Agents using MCP",
    description:
      "A hands-on course in connecting AI agents to tools, data, and services through the Model Context Protocol. It covers building MCP servers and clients while keeping context, permissions, and user approval explicit.",
    skills: [
      "Agentic AI",
      "MCP Architecture",
      "AI Workflows",
      "Tool Integration",
    ],
    concepts: [
      {
        title: "MCP architecture",
        description:
          "Understand hosts, clients, servers, and how MCP standardizes access beyond custom API integrations.",
      },
      {
        title: "FastMCP servers",
        description:
          "Expose tools, resources, and prompts that AI applications can discover and use.",
      },
      {
        title: "Client and transport integration",
        description:
          "Connect clients to single or multiple servers using STDIO and Streamable HTTP.",
      },
      {
        title: "Context-aware agent workflows",
        description:
          "Combine retrieval and tool use in structured interactions between agents and external services.",
      },
      {
        title: "Secure interactive execution",
        description:
          "Apply roots, sampling, elicitation, and permission-based approval to keep workflows controlled.",
      },
    ],
    file: "Build AI Agents using MCP.pdf",
    issuedOn: "June 16, 2026",
    sourceUrl: "https://www.coursera.org/learn/build-ai-agents-using-mcp",
  },
  {
    id: "nvidia",
    provider: "NVIDIA Deep Learning Institute",
    title: "Fundamentals of Deep Learning",
    description:
      "A certificate of competency in the fundamentals of deep learning. The hands-on curriculum covers training neural networks, improving image models with convolution and augmentation, and adapting pretrained models to new tasks.",
    skills: [
      "Neural Networks",
      "Convolutional Networks",
      "Data Augmentation",
      "Transfer Learning",
    ],
    concepts: [
      {
        title: "Neural network training",
        description:
          "Build and train networks, understand how parameters learn, and evaluate their predictions.",
      },
      {
        title: "Convolutional neural networks",
        description:
          "Apply convolutional architectures to learn visual patterns for image classification.",
      },
      {
        title: "Data augmentation",
        description:
          "Expand training variation to improve model accuracy when labeled data is limited.",
      },
      {
        title: "Transfer learning",
        description:
          "Adapt pretrained models and fine-tune learned features for a new classification task.",
      },
      {
        title: "Generalization and inference",
        description:
          "Address overfitting and use a trained model to make predictions on unseen data.",
      },
    ],
    file: "NVIDIA Fundamentals of Deep Learning.png",
    issuedOn: "August 11, 2026",
    sourceUrl: "https://github.com/NVDLI/fundamentals-of-deep-learning",
  },
  {
    id: "microsoft-sql-ai",
    provider: "Microsoft",
    title: "Microsoft Certified: SQL AI Developer Associate",
    description:
      "An associate certification in developing AI-enabled solutions across Microsoft SQL Server, Azure SQL, and SQL databases in Microsoft Fabric. It combines database engineering with security, performance, deployment practices, and AI integration.",
    skills: [
      "T-SQL",
      "Database Development",
      "SQL Security and Performance",
      "AI-enabled Databases",
    ],
    concepts: [
      {
        title: "Database design and T-SQL",
        description:
          "Design tables, constraints, indexes, views, and programmable database objects for application data.",
      },
      {
        title: "Data security",
        description:
          "Apply permissions, encryption, masking, row-level security, and auditing to protect database access.",
      },
      {
        title: "Performance and reliability",
        description:
          "Analyze query execution and manage transactions, concurrency, and performance bottlenecks.",
      },
      {
        title: "Database delivery",
        description:
          "Use SQL database projects, source control, testing, and CI/CD to deploy changes reliably.",
      },
      {
        title: "Models, embeddings, and search",
        description:
          "Integrate AI models and vector embeddings with SQL solutions for semantic and hybrid search.",
      },
      {
        title: "AI application integration",
        description:
          "Connect database data to AI-enabled applications and retrieval-augmented generation workflows.",
      },
    ],
    file: "Microsoft Certified SQL AI Developer Associate.png",
    issuedOn: "September 12, 2026",
    expiresOn: "September 13, 2027",
    credentialId: "6B83B3426C2B751E",
    sourceUrl:
      "https://learn.microsoft.com/en-us/credentials/certifications/developing-ai-enabled-database-solutions/",
  },
];

export const credentials: Credential[] = credentialRecords.map(
  (credential) => ({
    ...credential,
    url: `${baseUrl}Certificates/${encodeURIComponent(credential.file)}`,
    previewUrl: `${baseUrl}Certificates/previews/${credential.id}.png`,
  }),
);
