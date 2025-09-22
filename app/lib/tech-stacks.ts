import { TechStack } from '../types';

export const TECH_STACKS: TechStack[] = [
  // ===== TECHNICAL ROLES =====
  
  // A. Software Development & Engineering
  {
    id: 'react',
    name: 'React',
    category: 'Frontend Development',
    subcategory: 'Frontend Developer',
    description: 'JavaScript library for building user interfaces',
    icon: '⚛️',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Frontend Developer', 'Full-Stack Developer', 'Web Developer']
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'Frontend Development',
    subcategory: 'Frontend Developer',
    description: 'Platform for building mobile and desktop web applications',
    icon: '🅰️',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Frontend Developer', 'Full-Stack Developer', 'Web Developer']
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'Frontend Development',
    subcategory: 'Frontend Developer',
    description: 'Progressive JavaScript framework',
    icon: '💚',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Frontend Developer', 'Full-Stack Developer', 'Web Developer']
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend Development',
    subcategory: 'Frontend Developer',
    description: 'Typed superset of JavaScript',
    icon: '🔷',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Frontend Developer', 'Full-Stack Developer', 'Web Developer', 'Software Engineer']
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend Development',
    subcategory: 'Frontend Developer',
    description: 'Utility-first CSS framework',
    icon: '🎨',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Frontend Developer', 'Full-Stack Developer', 'Web Developer']
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend Development',
    subcategory: 'Frontend Developer',
    description: 'The React framework for production',
    icon: '▲',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Frontend Developer', 'Full-Stack Developer', 'Web Developer']
  },

  // Backend Development
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'JavaScript runtime built on Chrome\'s V8 engine',
    icon: '🟢',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'High-level programming language',
    icon: '🐍',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },
  {
    id: 'django',
    name: 'Django',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'High-level Python web framework',
    icon: '🎯',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'Modern, fast web framework for building APIs',
    icon: '⚡',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'Object-oriented programming language',
    icon: '☕',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },
  {
    id: 'spring',
    name: 'Spring Boot',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'Java-based framework for microservices',
    icon: '🍃',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },
  {
    id: 'csharp',
    name: 'C#',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'Modern, object-oriented programming language',
    icon: '🔷',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },
  {
    id: 'dotnet',
    name: '.NET',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'Free, cross-platform development platform',
    icon: '🔷',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },
  {
    id: 'go',
    name: 'Go',
    category: 'Backend Development',
    subcategory: 'Backend Developer',
    description: 'Open source programming language by Google',
    icon: '🐹',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Backend Developer', 'Full-Stack Developer', 'Software Engineer']
  },

  // Mobile Development
  {
    id: 'react-native',
    name: 'React Native',
    category: 'Mobile Development',
    subcategory: 'Mobile App Developer',
    description: 'Framework for building native mobile apps',
    icon: '📱',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Mobile App Developer']
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Mobile Development',
    subcategory: 'Mobile App Developer',
    description: 'UI toolkit for building natively compiled applications',
    icon: '🦋',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Mobile App Developer']
  },
  {
    id: 'swift',
    name: 'Swift',
    category: 'Mobile Development',
    subcategory: 'Mobile App Developer',
    description: 'Programming language for iOS development',
    icon: '🍎',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Mobile App Developer']
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'Mobile Development',
    subcategory: 'Mobile App Developer',
    description: 'Modern programming language for Android',
    icon: '🟣',
    roleType: 'technical',
    roleCategory: 'software-development',
    specificRoles: ['Mobile App Developer']
  },

  // B. Data & AI
  {
    id: 'python-data',
    name: 'Python (Data Science)',
    category: 'Data & AI',
    subcategory: 'Data Scientist',
    description: 'Python for data analysis and machine learning',
    icon: '🐍',
    roleType: 'technical',
    roleCategory: 'data-ai',
    specificRoles: ['Data Scientist', 'Data Analyst', 'Machine Learning Engineer', 'AI Engineer']
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'Data & AI',
    subcategory: 'Data Analyst',
    description: 'Data manipulation and analysis library',
    icon: '🐼',
    roleType: 'technical',
    roleCategory: 'data-ai',
    specificRoles: ['Data Scientist', 'Data Analyst']
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'Data & AI',
    subcategory: 'Data Scientist',
    description: 'Numerical computing library for Python',
    icon: '🔢',
    roleType: 'technical',
    roleCategory: 'data-ai',
    specificRoles: ['Data Scientist', 'Data Analyst', 'Machine Learning Engineer']
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    category: 'Data & AI',
    subcategory: 'Machine Learning Engineer',
    description: 'Open source machine learning platform',
    icon: '🧠',
    roleType: 'technical',
    roleCategory: 'data-ai',
    specificRoles: ['Machine Learning Engineer', 'AI Engineer']
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'Data & AI',
    subcategory: 'Machine Learning Engineer',
    description: 'Open source machine learning framework',
    icon: '🔥',
    roleType: 'technical',
    roleCategory: 'data-ai',
    specificRoles: ['Machine Learning Engineer', 'AI Engineer']
  },
  {
    id: 'apache-spark',
    name: 'Apache Spark',
    category: 'Data & AI',
    subcategory: 'Big Data Engineer',
    description: 'Unified analytics engine for big data processing',
    icon: '⚡',
    roleType: 'technical',
    roleCategory: 'data-ai',
    specificRoles: ['Big Data Engineer', 'Data Engineer']
  },
  {
    id: 'hadoop',
    name: 'Apache Hadoop',
    category: 'Data & AI',
    subcategory: 'Big Data Engineer',
    description: 'Distributed storage and processing framework',
    icon: '🐘',
    roleType: 'technical',
    roleCategory: 'data-ai',
    specificRoles: ['Big Data Engineer', 'Data Engineer']
  },

  // C. Cloud & DevOps
  {
    id: 'aws',
    name: 'AWS',
    category: 'Cloud & DevOps',
    subcategory: 'Cloud Engineer',
    description: 'Amazon Web Services cloud platform',
    icon: '☁️',
    roleType: 'technical',
    roleCategory: 'cloud-devops',
    specificRoles: ['Cloud Engineer', 'DevOps Engineer', 'Site Reliability Engineer']
  },
  {
    id: 'azure',
    name: 'Azure',
    category: 'Cloud & DevOps',
    subcategory: 'Cloud Engineer',
    description: 'Microsoft cloud computing platform',
    icon: '🔵',
    roleType: 'technical',
    roleCategory: 'cloud-devops',
    specificRoles: ['Cloud Engineer', 'DevOps Engineer', 'Site Reliability Engineer']
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    category: 'Cloud & DevOps',
    subcategory: 'Cloud Engineer',
    description: 'Google Cloud Platform',
    icon: '🌐',
    roleType: 'technical',
    roleCategory: 'cloud-devops',
    specificRoles: ['Cloud Engineer', 'DevOps Engineer', 'Site Reliability Engineer']
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Cloud & DevOps',
    subcategory: 'DevOps Engineer',
    description: 'Containerization platform',
    icon: '🐳',
    roleType: 'technical',
    roleCategory: 'cloud-devops',
    specificRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'System Administrator']
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    category: 'Cloud & DevOps',
    subcategory: 'DevOps Engineer',
    description: 'Container orchestration system',
    icon: '☸️',
    roleType: 'technical',
    roleCategory: 'cloud-devops',
    specificRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'System Administrator']
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    category: 'Cloud & DevOps',
    subcategory: 'DevOps Engineer',
    description: 'Open source automation server',
    icon: '🔧',
    roleType: 'technical',
    roleCategory: 'cloud-devops',
    specificRoles: ['DevOps Engineer', 'Site Reliability Engineer']
  },
  {
    id: 'terraform',
    name: 'Terraform',
    category: 'Cloud & DevOps',
    subcategory: 'DevOps Engineer',
    description: 'Infrastructure as Code tool',
    icon: '🏗️',
    roleType: 'technical',
    roleCategory: 'cloud-devops',
    specificRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'System Administrator']
  },
  {
    id: 'linux',
    name: 'Linux Administration',
    category: 'Cloud & DevOps',
    subcategory: 'System Administrator',
    description: 'Linux system administration and management',
    icon: '🐧',
    roleType: 'technical',
    roleCategory: 'cloud-devops',
    specificRoles: ['System Administrator', 'DevOps Engineer', 'Site Reliability Engineer']
  },

  // D. Testing & QA
  {
    id: 'selenium',
    name: 'Selenium',
    category: 'Testing & QA',
    subcategory: 'Automation Tester',
    description: 'Web browser automation framework',
    icon: '🌐',
    roleType: 'technical',
    roleCategory: 'testing-qa',
    specificRoles: ['QA Engineer', 'Automation Tester']
  },
  {
    id: 'cypress',
    name: 'Cypress',
    category: 'Testing & QA',
    subcategory: 'Automation Tester',
    description: 'End-to-end testing framework',
    icon: '🌲',
    roleType: 'technical',
    roleCategory: 'testing-qa',
    specificRoles: ['QA Engineer', 'Automation Tester']
  },
  {
    id: 'jest',
    name: 'Jest',
    category: 'Testing & QA',
    subcategory: 'Automation Tester',
    description: 'JavaScript testing framework',
    icon: '🎯',
    roleType: 'technical',
    roleCategory: 'testing-qa',
    specificRoles: ['QA Engineer', 'Automation Tester']
  },
  {
    id: 'junit',
    name: 'JUnit',
    category: 'Testing & QA',
    subcategory: 'Automation Tester',
    description: 'Java unit testing framework',
    icon: '☕',
    roleType: 'technical',
    roleCategory: 'testing-qa',
    specificRoles: ['QA Engineer', 'Automation Tester']
  },
  {
    id: 'manual-testing',
    name: 'Manual Testing',
    category: 'Testing & QA',
    subcategory: 'Manual Tester',
    description: 'Manual testing methodologies and practices',
    icon: '👥',
    roleType: 'technical',
    roleCategory: 'testing-qa',
    specificRoles: ['QA Engineer', 'Manual Tester']
  },
  {
    id: 'performance-testing',
    name: 'Performance Testing',
    category: 'Testing & QA',
    subcategory: 'Performance Tester',
    description: 'Load testing and performance optimization',
    icon: '⚡',
    roleType: 'technical',
    roleCategory: 'testing-qa',
    specificRoles: ['QA Engineer', 'Performance Tester']
  },

  // E. Security & Networking
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    category: 'Security & Networking',
    subcategory: 'Cybersecurity Engineer',
    description: 'Information security and threat protection',
    icon: '🔒',
    roleType: 'technical',
    roleCategory: 'security-networking',
    specificRoles: ['Cybersecurity Engineer', 'Security Analyst']
  },
  {
    id: 'network-security',
    name: 'Network Security',
    category: 'Security & Networking',
    subcategory: 'Network Engineer',
    description: 'Network infrastructure and security protocols',
    icon: '🌐',
    roleType: 'technical',
    roleCategory: 'security-networking',
    specificRoles: ['Network Engineer', 'Cybersecurity Engineer']
  },
  {
    id: 'penetration-testing',
    name: 'Penetration Testing',
    category: 'Security & Networking',
    subcategory: 'Ethical Hacker',
    description: 'Security vulnerability assessment and testing',
    icon: '🎯',
    roleType: 'technical',
    roleCategory: 'security-networking',
    specificRoles: ['Ethical Hacker', 'Penetration Tester', 'Security Analyst']
  },
  {
    id: 'firewall',
    name: 'Firewall Management',
    category: 'Security & Networking',
    subcategory: 'Network Engineer',
    description: 'Network security and firewall configuration',
    icon: '🛡️',
    roleType: 'technical',
    roleCategory: 'security-networking',
    specificRoles: ['Network Engineer', 'Cybersecurity Engineer']
  },

  // F. UI/UX & Design
  {
    id: 'figma',
    name: 'Figma',
    category: 'UI/UX & Design',
    subcategory: 'UI Designer',
    description: 'Collaborative interface design tool',
    icon: '🎨',
    roleType: 'technical',
    roleCategory: 'ui-ux-design',
    specificRoles: ['UI Designer', 'UX Designer', 'Product Designer']
  },
  {
    id: 'adobe-xd',
    name: 'Adobe XD',
    category: 'UI/UX & Design',
    subcategory: 'UX Designer',
    description: 'User experience design and prototyping tool',
    icon: '🎭',
    roleType: 'technical',
    roleCategory: 'ui-ux-design',
    specificRoles: ['UI Designer', 'UX Designer', 'Product Designer']
  },
  {
    id: 'sketch',
    name: 'Sketch',
    category: 'UI/UX & Design',
    subcategory: 'UI Designer',
    description: 'Digital design toolkit for Mac',
    icon: '✏️',
    roleType: 'technical',
    roleCategory: 'ui-ux-design',
    specificRoles: ['UI Designer', 'UX Designer', 'Product Designer']
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    category: 'UI/UX & Design',
    subcategory: 'Graphic Designer',
    description: 'Image editing and graphic design software',
    icon: '🖼️',
    roleType: 'technical',
    roleCategory: 'ui-ux-design',
    specificRoles: ['Graphic Designer', 'UI Designer', 'Product Designer']
  },
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    category: 'UI/UX & Design',
    subcategory: 'Graphic Designer',
    description: 'Vector graphics and illustration software',
    icon: '🎨',
    roleType: 'technical',
    roleCategory: 'ui-ux-design',
    specificRoles: ['Graphic Designer', 'UI Designer', 'Product Designer']
  },

  // G. Emerging Tech
  {
    id: 'blockchain',
    name: 'Blockchain',
    category: 'Emerging Tech',
    subcategory: 'Blockchain Developer',
    description: 'Distributed ledger technology and smart contracts',
    icon: '⛓️',
    roleType: 'technical',
    roleCategory: 'emerging-tech',
    specificRoles: ['Blockchain Developer']
  },
  {
    id: 'solidity',
    name: 'Solidity',
    category: 'Emerging Tech',
    subcategory: 'Blockchain Developer',
    description: 'Programming language for smart contracts',
    icon: '💎',
    roleType: 'technical',
    roleCategory: 'emerging-tech',
    specificRoles: ['Blockchain Developer']
  },
  {
    id: 'unity',
    name: 'Unity',
    category: 'Emerging Tech',
    subcategory: 'AR/VR Developer',
    description: 'Game engine for AR/VR development',
    icon: '🎮',
    roleType: 'technical',
    roleCategory: 'emerging-tech',
    specificRoles: ['AR/VR Developer']
  },
  {
    id: 'unreal-engine',
    name: 'Unreal Engine',
    category: 'Emerging Tech',
    subcategory: 'AR/VR Developer',
    description: '3D creation platform for games and AR/VR',
    icon: '🎯',
    roleType: 'technical',
    roleCategory: 'emerging-tech',
    specificRoles: ['AR/VR Developer']
  },
  {
    id: 'iot',
    name: 'IoT Development',
    category: 'Emerging Tech',
    subcategory: 'IoT Engineer',
    description: 'Internet of Things device development',
    icon: '🌐',
    roleType: 'technical',
    roleCategory: 'emerging-tech',
    specificRoles: ['IoT Engineer']
  },
  {
    id: 'robotics',
    name: 'Robotics',
    category: 'Emerging Tech',
    subcategory: 'Robotics Engineer',
    description: 'Robotic systems design and programming',
    icon: '🤖',
    roleType: 'technical',
    roleCategory: 'emerging-tech',
    specificRoles: ['Robotics Engineer']
  },

  // ===== NON-TECHNICAL ROLES =====

  // A. Management & Operations
  {
    id: 'project-management',
    name: 'Project Management',
    category: 'Management & Operations',
    subcategory: 'Project Manager',
    description: 'Planning, organizing, and managing resources',
    icon: '📊',
    roleType: 'non-technical',
    roleCategory: 'management-operations',
    specificRoles: ['Project Manager', 'Operations Manager']
  },
  {
    id: 'agile-scrum',
    name: 'Agile/Scrum',
    category: 'Management & Operations',
    subcategory: 'Scrum Master',
    description: 'Iterative development methodology',
    icon: '🏃',
    roleType: 'non-technical',
    roleCategory: 'management-operations',
    specificRoles: ['Scrum Master', 'Project Manager', 'Product Manager']
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'Management & Operations',
    subcategory: 'Project Manager',
    description: 'Issue and project tracking tool',
    icon: '🎯',
    roleType: 'non-technical',
    roleCategory: 'management-operations',
    specificRoles: ['Project Manager', 'Scrum Master', 'Product Manager']
  },
  {
    id: 'confluence',
    name: 'Confluence',
    category: 'Management & Operations',
    subcategory: 'Project Manager',
    description: 'Team collaboration and documentation platform',
    icon: '📚',
    roleType: 'non-technical',
    roleCategory: 'management-operations',
    specificRoles: ['Project Manager', 'Product Manager', 'Operations Manager']
  },
  {
    id: 'product-management',
    name: 'Product Management',
    category: 'Management & Operations',
    subcategory: 'Product Manager',
    description: 'Product strategy, roadmap, and lifecycle management',
    icon: '📈',
    roleType: 'non-technical',
    roleCategory: 'management-operations',
    specificRoles: ['Product Manager']
  },
  {
    id: 'hr-management',
    name: 'HR Management',
    category: 'Management & Operations',
    subcategory: 'HR Manager',
    description: 'Human resources management and recruitment',
    icon: '👥',
    roleType: 'non-technical',
    roleCategory: 'management-operations',
    specificRoles: ['HR Manager', 'Recruiter']
  },
  {
    id: 'recruitment',
    name: 'Recruitment',
    category: 'Management & Operations',
    subcategory: 'Recruiter',
    description: 'Talent acquisition and hiring processes',
    icon: '🔍',
    roleType: 'non-technical',
    roleCategory: 'management-operations',
    specificRoles: ['Recruiter', 'HR Manager']
  },

  // B. Business & Sales
  {
    id: 'business-analysis',
    name: 'Business Analysis',
    category: 'Business & Sales',
    subcategory: 'Business Analyst',
    description: 'Analyzing business processes and requirements',
    icon: '📊',
    roleType: 'non-technical',
    roleCategory: 'business-sales',
    specificRoles: ['Business Analyst']
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    category: 'Business & Sales',
    subcategory: 'Sales Executive',
    description: 'Customer relationship management platform',
    icon: '☁️',
    roleType: 'non-technical',
    roleCategory: 'business-sales',
    specificRoles: ['Sales Executive', 'Client Relationship Manager']
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'Business & Sales',
    subcategory: 'Marketing Specialist',
    description: 'Inbound marketing and sales platform',
    icon: '🎯',
    roleType: 'non-technical',
    roleCategory: 'business-sales',
    specificRoles: ['Marketing Specialist', 'Sales Executive']
  },
  {
    id: 'pipedrive',
    name: 'Pipedrive',
    category: 'Business & Sales',
    subcategory: 'Sales Executive',
    description: 'Sales pipeline management software',
    icon: '📈',
    roleType: 'non-technical',
    roleCategory: 'business-sales',
    specificRoles: ['Sales Executive', 'Client Relationship Manager']
  },
  {
    id: 'customer-success',
    name: 'Customer Success',
    category: 'Business & Sales',
    subcategory: 'Customer Success Manager',
    description: 'Customer retention and satisfaction management',
    icon: '💚',
    roleType: 'non-technical',
    roleCategory: 'business-sales',
    specificRoles: ['Customer Success Manager']
  },
  {
    id: 'client-relations',
    name: 'Client Relations',
    category: 'Business & Sales',
    subcategory: 'Client Relationship Manager',
    description: 'Managing and maintaining client relationships',
    icon: '🤝',
    roleType: 'non-technical',
    roleCategory: 'business-sales',
    specificRoles: ['Client Relationship Manager', 'Sales Executive']
  },

  // C. Content & Creative
  {
    id: 'technical-writing',
    name: 'Technical Writing',
    category: 'Content & Creative',
    subcategory: 'Technical Writer',
    description: 'Creating technical documentation and guides',
    icon: '📝',
    roleType: 'non-technical',
    roleCategory: 'content-creative',
    specificRoles: ['Technical Writer']
  },
  {
    id: 'content-writing',
    name: 'Content Writing',
    category: 'Content & Creative',
    subcategory: 'Content Writer',
    description: 'Creating engaging content for various platforms',
    icon: '✍️',
    roleType: 'non-technical',
    roleCategory: 'content-creative',
    specificRoles: ['Content Writer', 'Digital Marketing Executive']
  },
  {
    id: 'seo',
    name: 'SEO',
    category: 'Content & Creative',
    subcategory: 'SEO Specialist',
    description: 'Search engine optimization strategies',
    icon: '🔍',
    roleType: 'non-technical',
    roleCategory: 'content-creative',
    specificRoles: ['SEO Specialist', 'Digital Marketing Executive']
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    category: 'Content & Creative',
    subcategory: 'Video Editor',
    description: 'Video production and post-production editing',
    icon: '🎬',
    roleType: 'non-technical',
    roleCategory: 'content-creative',
    specificRoles: ['Video Editor']
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    category: 'Content & Creative',
    subcategory: 'Digital Marketing Executive',
    description: 'Online marketing strategies and campaigns',
    icon: '📱',
    roleType: 'non-technical',
    roleCategory: 'content-creative',
    specificRoles: ['Digital Marketing Executive', 'Marketing Specialist']
  },

  // D. Finance & Administration
  {
    id: 'financial-management',
    name: 'Financial Management',
    category: 'Finance & Administration',
    subcategory: 'Finance Manager',
    description: 'Financial planning, analysis, and reporting',
    icon: '💰',
    roleType: 'non-technical',
    roleCategory: 'finance-administration',
    specificRoles: ['Finance Manager']
  },
  {
    id: 'accounting',
    name: 'Accounting',
    category: 'Finance & Administration',
    subcategory: 'Accountant',
    description: 'Financial record keeping and tax preparation',
    icon: '📊',
    roleType: 'non-technical',
    roleCategory: 'finance-administration',
    specificRoles: ['Accountant', 'Finance Manager']
  },
  {
    id: 'office-administration',
    name: 'Office Administration',
    category: 'Finance & Administration',
    subcategory: 'Office Administrator',
    description: 'General office management and administrative support',
    icon: '📋',
    roleType: 'non-technical',
    roleCategory: 'finance-administration',
    specificRoles: ['Office Administrator']
  },
  {
    id: 'procurement',
    name: 'Procurement',
    category: 'Finance & Administration',
    subcategory: 'Procurement Specialist',
    description: 'Vendor management and purchasing processes',
    icon: '🛒',
    roleType: 'non-technical',
    roleCategory: 'finance-administration',
    specificRoles: ['Procurement Specialist']
  },

  // E. Support Roles
  {
    id: 'technical-support',
    name: 'Technical Support',
    category: 'Support Roles',
    subcategory: 'Technical Support Specialist',
    description: 'Technical assistance and troubleshooting',
    icon: '🛠️',
    roleType: 'non-technical',
    roleCategory: 'support-roles',
    specificRoles: ['Technical Support Specialist', 'IT Support Engineer']
  },
  {
    id: 'it-support',
    name: 'IT Support',
    category: 'Support Roles',
    subcategory: 'IT Support Engineer',
    description: 'IT infrastructure support and maintenance',
    icon: '💻',
    roleType: 'non-technical',
    roleCategory: 'support-roles',
    specificRoles: ['IT Support Engineer', 'Technical Support Specialist']
  },
  {
    id: 'customer-support',
    name: 'Customer Support',
    category: 'Support Roles',
    subcategory: 'Customer Support Executive',
    description: 'Customer service and issue resolution',
    icon: '🎧',
    roleType: 'non-technical',
    roleCategory: 'support-roles',
    specificRoles: ['Customer Support Executive']
  },
  {
    id: 'helpdesk',
    name: 'Help Desk',
    category: 'Support Roles',
    subcategory: 'Technical Support Specialist',
    description: 'First-line technical support and ticket management',
    icon: '🎫',
    roleType: 'non-technical',
    roleCategory: 'support-roles',
    specificRoles: ['Technical Support Specialist', 'IT Support Engineer']
  }
];

export const getTechStacksByCategory = (category: string) => {
  return TECH_STACKS.filter(stack => stack.category === category);
};

export const getTechStacksBySubcategory = (subcategory: string) => {
  return TECH_STACKS.filter(stack => stack.subcategory === subcategory);
};

export const getTechStacksByRoleType = (roleType: string) => {
  return TECH_STACKS.filter(stack => stack.roleType === roleType);
};

export const getTechStacksByRoleCategory = (roleCategory: string) => {
  return TECH_STACKS.filter(stack => stack.roleCategory === roleCategory);
};

export const getTechStackById = (id: string) => {
  return TECH_STACKS.find(stack => stack.id === id);
};

export const getCategories = () => {
  const categories = Array.from(new Set(TECH_STACKS.map(stack => stack.category)));
  return categories.map(category => ({
    id: category,
    name: category,
    icon: getCategoryIcon(category)
  }));
};

export const getSubcategories = (category?: string) => {
  const stacks = category ? getTechStacksByCategory(category) : TECH_STACKS;
  const subcategories = Array.from(new Set(stacks.map(stack => stack.subcategory).filter(Boolean)));
  return subcategories.map(subcategory => ({
    id: subcategory!,
    name: subcategory!,
    category: category || 'All'
  }));
};

export const getRoleCategories = (roleType?: string) => {
  const stacks = roleType ? getTechStacksByRoleType(roleType) : TECH_STACKS;
  const roleCategories = Array.from(new Set(stacks.map(stack => stack.roleCategory)));
  return roleCategories.map(roleCategory => ({
    id: roleCategory,
    name: roleCategory.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    icon: getRoleCategoryIcon(roleCategory)
  }));
};

const getCategoryIcon = (category: string) => {
  const icons: { [key: string]: string } = {
    'Frontend Development': '💡',
    'Backend Development': '⚙️',
    'Mobile Development': '📱',
    'Data & AI': '🧠',
    'Cloud & DevOps': '☁️',
    'Testing & QA': '🧪',
    'Security & Networking': '🔒',
    'UI/UX & Design': '🎨',
    'Emerging Tech': '🚀',
    'Management & Operations': '📊',
    'Business & Sales': '💼',
    'Content & Creative': '✍️',
    'Finance & Administration': '💰',
    'Support Roles': '🛠️'
  };
  return icons[category] || '📋';
};

const getRoleCategoryIcon = (roleCategory: string) => {
  const icons: { [key: string]: string } = {
    'software-development': '💻',
    'data-ai': '🧠',
    'cloud-devops': '☁️',
    'testing-qa': '🧪',
    'security-networking': '🔒',
    'ui-ux-design': '🎨',
    'emerging-tech': '🚀',
    'management-operations': '📊',
    'business-sales': '💼',
    'content-creative': '✍️',
    'finance-administration': '💰',
    'support-roles': '🛠️'
  };
  return icons[roleCategory] || '📋';
};