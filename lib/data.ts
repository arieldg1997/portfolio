export const profile = {
  name: "Ariel Dapia Graziani",
  roles: ["Data Architect", "Cloud Engineer", "Senior Data Engineer"],
  tagline: "Governed, Scalable & AI-Ready Data Platforms",
  location: "Argentina · Remote Contractor",
  email: "arieldg1997@gmail.com",
  linkedin: "https://www.linkedin.com/in/arieldapia/",
  resumeUrl: "/Ariel-Dapia-Graziani-Resume.pdf",
  summary:
    "Data Architect and Senior Data Engineer with 5+ years of experience designing and modernizing scalable, governed data platforms across AWS and Databricks. I combine hands-on engineering expertise with architectural leadership to define cloud-native architectures, metadata-driven frameworks, data governance standards, and deployment automation for regulated enterprise environments.",
  summaryExtended:
    "Experienced in Lakehouse modernization, cloud migration, Data Mesh, FinOps, and observability — translating complex requirements into reusable patterns, data contracts, governance models, and platform standards that improve delivery speed, reliability, auditability, and cross-team adoption.",
};

export const metrics = [
  {
    value: "5+",
    label: "Years of experience",
    detail: "AWS · Databricks · data platforms",
  },
  {
    value: "9×",
    label: "Faster dataset delivery",
    detail: "from 4 weeks to 3 days",
  },
  {
    value: "60×",
    label: "Faster provisioning",
    detail: "from 5 days to 2 hours",
  },
  {
    value: "−20%",
    label: "Monthly cloud spend",
    detail: "FinOps: rightsizing & automation",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  intro: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "SunnyData AI",
    role: "Senior Data Engineer",
    period: "Apr 2026 – Present",
    intro:
      "Leading the design and implementation of a metadata-driven Databricks Lakehouse modernization for a renewable energy analytics platform, establishing scalable ingestion, governance, and deployment standards.",
    highlights: [
      "Designed reusable ingestion frameworks for APIs, files, and database tables using Databricks Asset Bundles and data contracts, reducing source-specific implementation effort by ~50% and shortening entity onboarding from 2–3 days to less than 1 day.",
      "Defined auditable ingestion patterns for incremental loads, historical backfills, full-source reconciliation, deduplication, and soft deletes across 20+ ingested entities.",
      "Standardized Unity Catalog governance through automated metadata, tagging, and access-control synchronization, automating ~80% of recurring governance configuration.",
      "Strengthened platform reliability with automated validation, deployment workflows, test coverage, and operational metrics, cutting pre-deployment validation time by ~40%.",
    ],
    stack: ["Databricks", "Unity Catalog", "Asset Bundles", "Delta Lake", "Python", "CI/CD"],
  },
  {
    company: "ITTI",
    role: "Data Architect",
    period: "Aug 2023 – Apr 2026",
    intro:
      "Defined and led the design of enterprise data architectures on AWS in regulated fintech and banking contexts, enabling scalable, governed, metadata-driven platforms adopted across diverse business domains.",
    highlights: [
      "Architected a cloud-native Lakehouse on AWS (Terraform, Spark, Iceberg, Airflow) with real-time ingestion via Kinesis Streams/Firehose, consolidating 100+ business domains and reducing dataset delivery time from 4 weeks to 3 days.",
      "Directed the on-premise to AWS modernization, establishing IaC standards with Terraform and reducing environment provisioning from 5 days to 2 hours, with 80%+ of infrastructure managed as code.",
      "Defined reusable architecture patterns and domain ownership models aligned with Data Mesh principles, decreasing central-team dependencies from 10+ to 1 request per month.",
      "Established metadata-driven governance with AWS Glue, Lake Formation, and LF-Tags, integrating AI-assisted validation (Amazon Bedrock) to reach 70% metadata completeness and cut downstream inconsistencies by 30%.",
      "Embedded FinOps principles into architectural decisions, reducing monthly AWS spend by 20% through rightsizing, automation, and governance.",
    ],
    stack: ["AWS", "Terraform", "Spark", "Iceberg", "Airflow", "Kinesis", "Lake Formation", "Bedrock"],
  },
  {
    company: "Santander Tecnología",
    role: "Cloud Engineer",
    period: "Jul 2022 – Aug 2023",
    intro:
      "Led the modernization of Santander's global data ecosystem, strengthening scalability, governance, and observability during the migration from on-premise Hadoop environments to AWS.",
    highlights: [
      "Architected and standardized observability frameworks with SRE practices, reducing detection time from 35 to 5 minutes and cutting downtime from 120 to 30 minutes.",
      "Implemented end-to-end lineage and metadata traceability, lowering impact-analysis time from 3 days to 4 hours and decreasing downstream incidents by 25%.",
      "Unified governance and monitoring standards across data, infra, and ops teams, resolving 10+ cross-team incidents per quarter and sustaining >95% SLA compliance.",
      "Drove IaC and DevSecOps adoption across AWS accounts, reducing IAM permission excess by 35% and reaching 90% resource tagging coverage.",
    ],
    stack: ["AWS", "Hadoop", "SRE", "IaC", "DevSecOps", "Observability"],
  },
  {
    company: "Santander Tecnología",
    role: "Data Platform Engineer",
    period: "Sep 2021 – Jul 2022",
    intro:
      "Engineered and modernized data pipelines and analytical models within Santander's data platform in a highly regulated banking environment.",
    highlights: [
      "Migrated legacy PL/SQL processes to Spark, improving runtime by 50% and enabling horizontal scalability for large analytical workloads.",
      "Optimized core ETL jobs and dimensional models (Kimball/Inmon), reducing delivery time for new datasets from 4 weeks to 1 week.",
      "Introduced validation and monitoring standards, lowering recurring pipeline failures by 25% and increasing throughput by 30%.",
    ],
    stack: ["Spark", "PL/SQL", "ETL", "Data Modeling", "Kimball/Inmon"],
  },
  {
    company: "Consejo Interuniversitario Nacional (CIN)",
    role: "AI Researcher",
    period: "Aug 2020 – Sep 2021",
    intro:
      "Awarded a national research scholarship to study artificial intelligence models and their practical applications, highlighting the critical role of data quality and governance as foundations for effective data systems.",
    highlights: [],
    stack: ["AI/ML", "Research", "Data Quality"],
  },
];

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Cloud & Data Platforms",
    items: ["AWS", "Databricks", "S3", "Glue", "Lake Formation", "EMR", "Redshift", "Kinesis", "Lambda", "Unity Catalog", "Lakeflow"],
  },
  {
    category: "Data Architecture & Governance",
    items: ["Data Lakehouse", "Data Mesh", "Data Modeling", "Metadata Management", "Data Contracts", "Data Lineage", "Data Governance", "Batch & Streaming"],
  },
  {
    category: "Data Engineering",
    items: ["Spark", "Apache Airflow", "Iceberg", "Delta Lake", "Parquet", "dbt", "ETL/ELT", "Databricks Asset Bundles"],
  },
  {
    category: "Infrastructure & Operations",
    items: ["Terraform", "Docker", "Kubernetes", "CI/CD", "DevSecOps", "FinOps", "Cloud Governance", "Observability & SRE"],
  },
  {
    category: "Programming & Databases",
    items: ["Python", "SQL", "Bash", "REST APIs", "PostgreSQL", "Oracle", "DynamoDB", "DocumentDB"],
  },
  {
    category: "Ways of Working",
    items: ["Architecture Decision Records", "Technical Documentation", "Mentoring", "Agile", "Scrum"],
  },
];

export const certifications = [
  { name: "Databricks Certified Data Engineer Professional", issuer: "Databricks" },
  { name: "Databricks Certified Data Engineer Associate", issuer: "Databricks" },
  { name: "AWS Community Builder (Data)", issuer: "Amazon Web Services" },
  { name: "Claude Certified Architect (CCA)", issuer: "Anthropic" },
];

export const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    school: "National University of La Plata (UNLP)",
  },
];

export const languages = [
  { name: "Spanish", level: "Native" },
  { name: "English", level: "B2" },
];

export const articles = [
  {
    title: "High Availability y Disaster Recovery en 11 minutos",
    description:
      "A practical explainer of High Availability and Disaster Recovery — two concepts that show up constantly in AWS certification exams and real-world architectures.",
    url: "https://medium.com/@arieldg1997/high-availability-y-disaster-recovery-en-11-minutos-1b61f771a79a",
    meta: "Medium · Feb 2026 · 11 min read · Spanish",
  },
  {
    title: "Más allá de Airflow: orquestación en AWS multi-account",
    description:
      "How we tackled pipeline orchestration beyond Airflow in a multi-account AWS environment — lessons learned building a real enterprise data platform.",
    url: "https://medium.com/@arieldg1997/m%C3%A1s-all%C3%A1-de-airflow-orquestaci%C3%B3n-en-aws-multi-account-2cb77333a6dc",
    meta: "Medium · Jan 2026 · 9 min read · Spanish",
  },
];

export const talks = [
  {
    title: "Speaker — AI for Business, powered by AWS (IAE Business School)",
    description:
      "Spoke at the 2nd LATAM edition of the “AI for Business” executive program by IAE Business School and AWS in Asunción — helping business leaders turn AI adoption into data-driven value.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7399511718143459328/",
    meta: "Nov 2025",
    location: "Paraguay",
  },
  {
    title: "Co-speaker — ITTI's Data Mesh, pre-re:Invent session",
    description:
      "Co-presented ITTI's Cross-Company Data Mesh platform ahead of AWS re:Invent 2025 — an in-person session at the itti offices covering domain ownership, data products, and federated governance on AWS.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7369409333547266048/",
    meta: "Sep 2025",
    location: "Argentina",
  },
  {
    title: "Speaker — Power Up Your Future with Data",
    description:
      "Spoke on advanced analytics, AI, and building a data-driven culture at an industry event alongside MODO, Toyota, S1 Gateway, ERON International, and Finnegans.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7369409577517350913/",
    meta: "Sep 2025",
    location: "Argentina",
  },
];
