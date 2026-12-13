import {
  Cloud,
  Code2,
  Database,
  Globe2,
  LockKeyhole,
  Network,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from 'lucide-react'

export type ProjectGroupId = 'cloud-infrastructure' | 'application-security' | 'data-resilience'

export type Project = {
  number: string
  name: string
  group: ProjectGroupId
  category: string
  description: string
  highlights: string[]
  technologies: string[]
  icon: LucideIcon
  visual: string
  visualTitle: string
  previewLabel: string
  repositoryUrl?: string
  supportedFileTypes?: string[]
  featured?: boolean
  scopeNote?: string
}

export type PersonalInformation = {
  name: string
  shortName: string
  professionalTitle: string
  location: string
  email: string
  phone: string
  phoneLink: string
  education: {
    institution: string
    degree: string
    years: string
    currentYear: string
  }
  social: {
    github?: string
    linkedin?: string
  }
}

export const portfolio: PersonalInformation = {
  name: 'Otieno Vincent Omondi',
  shortName: 'Vincent Omondi',
  professionalTitle: 'Aspiring Cloud & Infrastructure Engineer | AWS | Networking | Linux | Cybersecurity',
  location: 'Busia, Kenya',
  email: 'otienovincentomondi004@gmail.com',
  phone: '+254 712 883 240',
  phoneLink: '+254712883240',
  education: {
    institution: 'Kisii University',
    degree: 'Bachelor of Applied Computer Science',
    years: '2024 — 2028',
    currentYear: 'Currently in Third Year',
  },
  social: {
    github: '',
    linkedin: '',
  },
}

export const contactEmail = portfolio.email

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const skills: { title: string; icon: LucideIcon; items: string[] }[] = [
  {
    title: 'Cloud & Infrastructure',
    icon: Cloud,
    items: ['AWS', 'EC2', 'VPC', 'IAM', 'Security Groups', 'CloudTrail', 'Nginx'],
  },
  {
    title: 'Networking',
    icon: Network,
    items: ['Network Design and Management', 'IP Addressing', 'CIDR', 'Subnetting', 'LAN/WAN Fundamentals', 'Network Security', 'DNS', 'Connectivity Troubleshooting'],
  },
  {
    title: 'Systems Administration',
    icon: Terminal,
    items: ['Ubuntu', 'Kali Linux', 'Windows', 'SSH', 'Linux User and Permission Management', 'systemctl', 'journalctl', 'APT'],
  },
  {
    title: 'Programming',
    icon: Code2,
    items: ['Python', 'Java', 'React'],
  },
  {
    title: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'MySQL'],
  },
]

export const projectGroups: { id: ProjectGroupId; label: string; description: string }[] = [
  {
    id: 'cloud-infrastructure',
    label: 'Cloud Infrastructure and Security',
    description: 'Cloud, networking and systems projects.',
  },
  {
    id: 'application-security',
    label: 'Application Security',
    description: 'Secure application design and vulnerability assessment.',
  },
  {
    id: 'data-resilience',
    label: 'Data Resilience and Systems',
    description: 'Data quality, processing and system resilience.',
  },
]

export const projects: Project[] = [
  {
    number: '01',
    name: 'CloudSentinel',
    group: 'cloud-infrastructure',
    category: 'AWS CLOUD SECURITY MONITORING',
    description: 'A Python and FastAPI-based cloud security monitoring project designed to monitor AWS resources, identify potential security risks, detect suspicious activities and generate security alerts.',
    highlights: [
      'AWS EC2, IAM & Security Group monitoring',
      'CloudTrail activity monitoring',
      'Suspicious activity detection',
      'Security alert generation',
      'Python backend & FastAPI API development',
    ],
    technologies: ['Python', 'FastAPI', 'AWS', 'CloudTrail'],
    icon: Shield,
    visual: 'sentinel',
    visualTitle: 'CloudSentinel',
    previewLabel: 'CLOUD SECURITY',
    featured: true,
  },
  {
    number: '02',
    name: 'AWS EC2 Website Deployment',
    group: 'cloud-infrastructure',
    category: 'CLOUD DEPLOYMENT',
    description: 'Practical deployment of a website on an AWS EC2 Linux instance using SSH and Nginx, including server configuration and network access management.',
    highlights: ['EC2 deployment', 'Linux server configuration', 'SSH access', 'Nginx setup', 'Security Group configuration', 'Website hosting'],
    technologies: ['AWS EC2', 'Linux', 'SSH', 'Nginx'],
    icon: Globe2,
    visual: 'deployment',
    visualTitle: 'EC2 → Nginx',
    previewLabel: 'WEB DEPLOYMENT',
  },
  {
    number: '03',
    name: 'Linux Server Administration',
    group: 'cloud-infrastructure',
    category: 'SYSTEMS ADMINISTRATION',
    description: 'Hands-on Linux administration exercises covering user management, permissions, shared directories, software installation, service management, process monitoring and system logs.',
    highlights: ['User & permission management', 'Shared directories', 'Software installation', 'Service & process management', 'System logs'],
    technologies: ['Ubuntu', 'Linux', 'systemctl', 'APT'],
    icon: Server,
    visual: 'linux',
    visualTitle: 'Linux / shell',
    previewLabel: 'SERVER OPERATIONS',
  },
  {
    number: '04',
    name: 'AWS Networking & Cloud Security',
    group: 'cloud-infrastructure',
    category: 'NETWORKING & SECURITY',
    description: 'Practical exploration of AWS networking concepts, including VPCs, CIDR addressing, subnets, Internet Gateways, route tables, Security Groups and Network ACLs.',
    highlights: ['VPC & CIDR planning', 'Subnet design', 'Internet Gateways & route tables', 'Security Groups', 'Network ACLs'],
    technologies: ['AWS VPC', 'CIDR', 'Subnets', 'Security'],
    icon: Network,
    visual: 'network',
    visualTitle: 'VPC / subnets',
    previewLabel: 'NETWORK DESIGN',
  },
  {
    number: '05',
    name: 'AWS IAM Access Management',
    group: 'cloud-infrastructure',
    category: 'IDENTITY & ACCESS',
    description: 'Practical AWS IAM exercises involving users, roles, custom policies and trust relationships, including EC2ReadOnlyCustomPolicy and EC2ReadOnlyTestRole.',
    highlights: ['IAM users & roles', 'Custom policy creation', 'Trust relationships', 'EC2ReadOnlyCustomPolicy', 'EC2ReadOnlyTestRole'],
    technologies: ['AWS IAM', 'JSON policy', 'EC2'],
    icon: LockKeyhole,
    visual: 'iam',
    visualTitle: 'IAM / policy',
    previewLabel: 'ACCESS CONTROL',
  },
  {
    number: '06',
    name: 'CloudGuard Enterprise',
    group: 'application-security',
    category: 'APPLICATION SECURITY · VULNERABILITY ASSESSMENT',
    description: 'A Python and FastAPI scanning backend with a React and Vite frontend for pre-deployment assessment of source, configuration and infrastructure files. Findings include severity, location and remediation guidance.',
    highlights: [
      'Checks for exposed secrets, risky code and cloud configuration issues',
      'Findings include severity, file/line, explanation, remediation and CWE reference',
      'Scans supported source/config text, JSON, PDF, ZIP and Terraform JSON files',
      'Results are flagged for manual review',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'Vite', 'PostgreSQL / SQLite'],
    icon: ShieldCheck,
    visual: 'cloudguard',
    visualTitle: 'File assessment',
    previewLabel: 'SECURITY SCANNING',
    repositoryUrl: 'https://github.com/vincent54-sudo/cloudguard-enterprise',
    supportedFileTypes: [
      '.c', '.cfg', '.conf', '.cpp', '.cs', '.css', '.dart', '.env', '.go',
      '.h', '.hcl', '.hpp', '.htm', '.html', '.ini', '.java', '.js', '.jsx',
      '.json', '.kt', '.md', '.php', '.properties', '.py', '.rb', '.sh',
      '.sql', '.swift', '.tf', '.tf.json', '.tfvars', '.tfvars.json', '.toml',
      '.ts', '.tsx', '.txt', '.xml', '.yaml', '.yml', '.pdf', '.zip',
    ],
    scopeNote: 'Heuristic file checks only; cloud-provider onboarding and automated remediation are not implemented.',
  },
  {
    number: '07',
    name: 'SQL Injection Defence',
    group: 'application-security',
    category: 'APPLICATION SECURITY · SECURE DATABASE DEVELOPMENT',
    description: 'A Python and FastAPI security platform that detects suspicious SQL patterns on lookups, blocks matching requests before database access and scopes client records to their session.',
    highlights: [
      'Normalizes and decodes lookup input before signature checks',
      'Detects common injection patterns and blocks suspicious lookups',
      'Uses SQLAlchemy ORM filters for session-scoped record lookups',
      'Writes redacted security audit events for blocked requests',
    ],
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite / PostgreSQL'],
    icon: LockKeyhole,
    visual: 'sql-defence',
    visualTitle: 'Guarded query',
    previewLabel: 'DATABASE DEFENCE',
    repositoryUrl: 'https://github.com/vincent54-sudo/CodeAlpha_SQLInjectionDefense',
  },
  {
    number: '08',
    name: 'Enterprise Data Redundancy System',
    group: 'data-resilience',
    category: 'DATA RESILIENCE · DATA QUALITY',
    description: 'A FastAPI data-management app for identifying and removing duplicate rows in uploaded datasets. The repository implements data deduplication and reporting—not backup or storage replication.',
    highlights: [
      'Processes CSV, Excel and JSON datasets',
      'Exact matching with optional case-insensitive and fuzzy duplicate checks',
      'Exports cleaned data, removed rows and PDF reports',
      'Stores user-scoped job history with SQLite',
    ],
    technologies: ['Python', 'FastAPI', 'Pandas', 'SQLite', 'RapidFuzz', 'ReportLab'],
    icon: Database,
    visual: 'data-resilience',
    visualTitle: 'Dataset processing',
    previewLabel: 'DATA QUALITY',
    repositoryUrl: 'https://github.com/vincent54-sudo/CodeAlpha_Enterprise-Data-Redundancy-System',
    scopeNote: 'Despite the project name, the current implementation is a dataset deduplication tool, not a backup/replication system.',
  },
]

export const learningInterests = [
  'Advanced AWS infrastructure',
  'Cloud architecture',
  'Network engineering',
  'Linux server administration',
  'AWS security',
  'Docker and containerization',
  'DevOps and CI/CD',
  'Infrastructure as Code',
]
