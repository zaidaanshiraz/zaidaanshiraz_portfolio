export type Category =
  | 'Cloud & DevOps'
  | 'AI & Data Science'
  | 'Cybersecurity & Networking'
  | 'Software Development'
  | 'Business & Soft Skills'
  | 'Achievements / Events';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  category: Category;
  credentialId?: string;
  skills?: string[];
  logo: string;
  fileLinks?: { pdf?: string; image?: string; externalUrl?: string };
  description?: string;
}

export const certificates: Certificate[] = [
  // 🌩️ CLOUD & DEVOPS
  {
    id: 'oci-ds-pro',
    title: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
    issuer: 'Oracle',
    issueDate: 'Oct 2025',
    category: 'Cloud & DevOps',
    credentialId: '',
    logo: '/oracle_logo.jpg',
    fileLinks: {
      pdf: '/certificates/oci-data-science-professional.pdf',
      image: '/certificates/oci-data-science-professional.jpg',
      externalUrl: ''
    },
    skills: ['Cloud', 'OCI', 'Data Science', 'Security'],
    description: 'Earned professional-level expertise in using Oracle Cloud for scalable data science workloads.'
  },
  {
    id: 'oci-net-pro',
    title: 'Oracle Cloud Infrastructure 2025 Certified Networking Professional',
    issuer: 'Oracle',
    issueDate: 'Oct 2025',
    category: 'Cloud & DevOps',
    credentialId: '',
    logo: '/oracle_logo.jpg',
    fileLinks: {
      pdf: '/certificates/oci-networking-professional.pdf',
      image: '/certificates/oci-networking-professional.jpg',
      externalUrl: ''
    },
    skills: ['Cloud Networking', 'VPC', 'OCI', 'Security'],
    description: 'Validated networking expertise on Oracle Cloud including VCN, load balancing and routing.'
  },
  {
    id: 'oci-found',
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    issueDate: 'Sep 2025',
    category: 'Cloud & DevOps',
    credentialId: '',
    logo: '/oracle_logo.jpg',
    fileLinks: {
      pdf: '/certificates/oci-foundations.pdf',
      image: '/certificates/oci-foundations.jpg',
      externalUrl: ''
    },
    skills: ['Cloud Infrastructure', 'OCI Fundamentals'],
    description: 'Foundational certification validating core Oracle Cloud knowledge and services overview.'
  },
  {
    id: 'pw-devops-101',
    title: 'DevOps 101: A Beginner Guide to Automation & Deployment Program',
    issuer: 'PhysicsWallah',
    issueDate: 'Mar 2025',
    category: 'Cloud & DevOps',
    credentialId: '89d2c71f-752d-4003-94ad-8c8ae11aa156',
    logo: '/Physiscs_wallah_Logo.jpg',
    fileLinks: {
      pdf: '/certificates/devops-101.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['DevOps', 'Automation', 'CI/CD', 'Deployment'],
    description: 'Learned the fundamentals of automated deployments and CI/CD workflows.'
  },
  {
    id: 'forage-sol-arch',
    title: 'Solutions Architecture Job Simulation',
    issuer: 'Forage',
    issueDate: 'Nov 2025',
    credentialId: 'JoFxwXa4fxQzzM7Rz',
    category: 'Cloud & DevOps',
    logo: '/theforage_logo.jpg',
    fileLinks: {
      pdf: '/certificates/solutions-architecture-simulation.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Architecture Design', 'Cloud Systems', 'Problem Solving'],
    description: 'Hands-on simulation demonstrating cloud architecture design thinking and solution planning.'
  }
];

export default certificates;

// Additional AI & Data Science certificates appended per user request
certificates.push(
  {
    id: 'google-gemini-student',
    title: 'Gemini Certified Student',
    issuer: 'Google University',
    issueDate: 'Oct 2025',
    expiryDate: 'Oct 2028',
    category: 'AI & Data Science',
    credentialId: '',
    logo: '/Google_Logo.jpg',
    fileLinks: {
      pdf: '/certificates/google-gemini-student.pdf',
      image: '/certificates/google-gemini-student.png',
      externalUrl: ''
    },
    skills: ['Generative AI', 'Google Gemini'],
    description: 'Certified foundational knowledge in Gemini AI ecosystem and model capabilities.'
  },
  {
    id: 'google-genai-level3',
    title: 'Level 3: Generative AI',
    issuer: 'Google',
    issueDate: 'Oct 2025',
    category: 'AI & Data Science',
    credentialId: '19649619',
    logo: '/Google_Logo.jpg',
    fileLinks: {
      pdf: '/certificates/google-genai-level3.pdf',
      image: '/certificates/google-genai-level3.png',
      externalUrl: ''
    },
    skills: ['GenAI', 'LLMs'],
    description: 'Completed an advanced level of Google Generative AI skill competency assessment.'
  },
  {
    id: 'forage-cyber',
    title: 'Deloitte Cyber Job Simulation',
    issuer: 'Forage',
    issueDate: 'Oct 2025',
    category: 'AI & Data Science',
    logo: '/theforage_logo.jpg',
    fileLinks: {
      pdf: '/certificates/deloitte-cyber-job-simulation.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Threat Analysis', 'Cyber Risk Assessment'],
    description: 'Hands-on cyber security simulation with emphasis on risk analysis and automation tools.'
  },
  {
    id: 'coursera-fraudfinder',
    title: 'Data Analysis with the FraudFinder Workshop',
    issuer: 'Coursera',
    issueDate: 'Nov 2024',
    category: 'AI & Data Science',
    logo: '/coursera_logo.jpg',
    fileLinks: {
      pdf: '/certificates/fraudfinder.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['ML', 'Data Cleaning', 'EDA'],
    description: 'Learned how machine learning can detect fraudulent activities in real datasets.'
  },
  {
    id: 'coursera-bigquery',
    title: 'How to Build a BI Dashboard Using Google Data Studio and BigQuery',
    issuer: 'Google Cloud Training Online',
    issueDate: 'Nov 2024',
    category: 'AI & Data Science',
    logo: '/Google_Cloud_logo.jpg',
    fileLinks: {
      pdf: '/certificates/bigquery-bi-dashboard.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['BI', 'BigQuery', 'Dashboarding'],
    description: 'Built an end-to-end BI dashboard pipeline using BigQuery and Google Data Studio.'
  },
  {
    id: 'coursera-edatool',
    title: 'Exploratory Data Analysis With Python and Pandas',
    issuer: 'Coursera',
    issueDate: 'Dec 2024',
    credentialId: 'BMR8JKZTAQ3E',
    category: 'AI & Data Science',
    logo: '/coursera_logo.jpg',
    fileLinks: {
      pdf: '/certificates/eda-python-pandas.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['EDA', 'Python', 'NumPy', 'Pandas'],
    description: 'Completed a guided project analyzing real datasets using Python and visualization tools.'
  },
  {
    id: 'coursera-fakenews',
    title: 'Fake News Detection with Machine Learning',
    issuer: 'Coursera',
    issueDate: 'Dec 2024',
    credentialId: 'KM5F3D7VPRGX',
    category: 'AI & Data Science',
    logo: '/coursera_logo.jpg',
    fileLinks: {
      pdf: '/certificates/fake-news-detection.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['NLP', 'Deep Learning', 'LSTM'],
    description: 'Developed and trained an LSTM model for detecting fake news using text sequences.'
  },
  {
    id: 'google-ai-essentials',
    title: 'Google AI Essentials',
    issuer: 'Google Career Certificates',
    issueDate: 'Nov 2024',
    category: 'AI & Data Science',
    logo: '/Google_Logo.jpg',
    fileLinks: {
      pdf: '/certificates/google-ai-essentials.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['AI Foundations'],
    description: 'Certified in fundamentals of artificial intelligence and practical use of AI tools.'
  },
  {
    id: 'infosys-ai-ml',
    title: 'Fundamentals of AI & ML: Metrics & Evaluation',
    issuer: 'Infosys Springboard',
    issueDate: 'Jun 2025',
    category: 'AI & Data Science',
    logo: '/infosys_springboard_logo.jpg',
    fileLinks: {
      pdf: '/certificates/ai-ml-metrics.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['ML Metrics', 'Model Evaluation'],
    description: 'Learned how evaluation metrics affect AI model reliability and fairness.'
  },
  {
    id: 'hp-data-analytics',
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE',
    issueDate: 'Nov 2024',
    category: 'AI & Data Science',
    credentialId: 'a6c8d8e5-1371-4fe7-b73e-11047562df97',
    logo: '/hplife_logo.jpg',
    fileLinks: {
      pdf: '/certificates/hp-data-science.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Data Analytics'],
    description: 'Certified foundational data science and analytics skills by HP LIFE.'
  }
);

// Software Development certificates (user-provided)
certificates.push(
  {
    id: 'coursera-python-first',
    title: 'Create Your First Python Program',
    issuer: 'Coursera',
    issueDate: 'Dec 2024',
    category: 'Software Development',
    skills: ['Python'],
    logo: '/coursera_logo.jpg',
    fileLinks: {
      pdf: '/certificates/python-first-program.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Designed and executed a foundational Python program while learning key syntax fundamentals.'
  },
  {
    id: 'ibm-prompt-eng',
    title: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM',
    issueDate: 'Nov 2024',
    category: 'Software Development',
    logo: '/ibm_logo.jpg',
    fileLinks: {
      pdf: '/certificates/ibm-prompt-engineering-basics.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Prompt Engineering', 'AI Application'],
    description: 'Studied fundamentals of designing effective prompts for generative AI models.'
  },
  {
    id: 'greatlearning-frontend',
    title: 'Front End Development - HTML',
    issuer: 'Great Learning',
    issueDate: 'Nov 2024',
    category: 'Software Development',
    skills: ['HTML', 'Web Development'],
    logo: '/great_learning_logo.jpg',
    fileLinks: {
      pdf: '/certificates/frontend-html.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Learned structural and semantic HTML for modern web development.'
  },
  {
    id: 'iitb-postgresql',
    title: 'RDBMS PostgreSQL Training',
    issuer: 'Spoken Tutorial Project - IIT Bombay',
    issueDate: 'May 2025',
    credentialId: '426S844XPF',
    category: 'Software Development',
    skills: ['PostgreSQL', 'SQL', 'Normalization'],
    logo: '/IIT Bombay_logo.png',
    fileLinks: {
      pdf: '/certificates/rdbms-postgresql.pdf',
      image: '/certificates/rdbms-postgresql.jpg',
      externalUrl: ''
    },
    description: 'Gained strong SQL querying and database management skills.'
  },
  {
    id: 'simplilearn-nosql',
    title: 'Introduction to NoSQL',
    issuer: 'Simplilearn',
    issueDate: 'Dec 2024',
    category: 'Software Development',
    skills: ['NoSQL', 'Databases'],
    logo: '/SimpliLearn_Logo.jpg',
    fileLinks: {
      pdf: '/certificates/nosql.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Studied NoSQL data models and modern non-relational database use cases.'
  },
  {
    id: 'udemy-sql-basic',
    title: 'SQL',
    issuer: 'Udemy',
    issueDate: 'Jul 2024',
    category: 'Software Development',
    skills: ['SQL'],
    logo: '/recruitment_certification_course_udemy_logo.jpg',
    fileLinks: {
      pdf: '/certificates/udemy-sql.pdf',
      image: '/certificates/udemy-sql.jpg',
      externalUrl: ''
    },
    description: 'Completed SQL fundamentals including CRUD, joins and basic queries.'
  },
  {
    id: 'skillfected-sql-bootcamp',
    title: 'SQL Bootcamp',
    issuer: 'SkillEcted',
    issueDate: 'Jan 2025',
    category: 'Software Development',
    skills: ['SQL', 'Database Queries'],
    logo: '/skillected_logo.jpg',
    fileLinks: {
      pdf: '/certificates/sql-bootcamp.pdf',
      image: '/certificates/sql-bootcamp.png',
      externalUrl: ''
    },
    description: 'Hands-on SQL practice on relational database problems.'
  },
  {
    id: 'infosys-dbms-1',
    title: 'Database Management Systems - Part 1',
    issuer: 'Infosys Springboard',
    issueDate: 'Jul 2024',
    category: 'Software Development',
    skills: ['DBMS'],
    logo: '/infosys_springboard_logo.jpg',
    fileLinks: {
      pdf: '/certificates/dbms-part-1.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Learned relational schema design concepts in DBMS.'
  },
  {
    id: 'infosys-dbms-2',
    title: 'Database Management Systems - Part 2',
    issuer: 'Infosys Springboard',
    issueDate: 'Jul 2024',
    category: 'Software Development',
    skills: ['DBMS'],
    logo: '/infosys_springboard_logo.jpg',
    fileLinks: {
      pdf: '/certificates/dbms-part-2.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Advanced database operations and normalization rules.'
  },
  {
    id: 'udemy-python',
    title: 'Learn Python from Scratch',
    issuer: 'Udemy',
    issueDate: 'Jul 2024',
    credentialId: 'UC-23340098-2711-4365-9478-a8d16ac9fa33',
    category: 'Software Development',
    skills: ['Python', 'Programming'],
    logo: '/recruitment_certification_course_udemy_logo.jpg',
    fileLinks: {
      pdf: '/certificates/learn-python.pdf',
      image: '/certificates/learn-python.jpg',
      externalUrl: ''
    },
    description: 'Learned Python fundamentals including loops, functions and debugging.'
  },
  {
    id: 'udemy-big-data',
    title: 'Big Data Basics',
    issuer: 'Udemy',
    issueDate: 'Jun 2024',
    category: 'Software Development',
    skills: ['Big Data'],
    logo: '/recruitment_certification_course_udemy_logo.jpg',
    fileLinks: {
      pdf: '/certificates/bigdata-basics.pdf',
      image: '/certificates/bigdata-basics.jpg',
      externalUrl: ''
    },
    description: 'Understanding large-scale data processing and Hadoop ecosystem basics.'
  },
  {
    id: 'udemy-big-data-2',
    title: 'Big Data',
    issuer: 'Udemy',
    issueDate: 'Jun 2024',
    category: 'Software Development',
    skills: ['Big Data'],
    logo: '/recruitment_certification_course_udemy_logo.jpg',
    fileLinks: {
      pdf: '/certificates/bigdata.pdf',
      image: '/certificates/bigdata.jpg',
      externalUrl: ''
    },
    description: 'Covered distributed processing and large dataset handling concepts.'
  }
);

// Business & Soft Skills certificates (user-provided)
certificates.push(
  {
    id: 'simplilearn-business-analysis',
    title: 'Business Analysis Basics',
    issuer: 'Simplilearn',
    issueDate: 'Nov 2024',
    credentialId: '7541206',
    category: 'Business & Soft Skills',
    skills: ['Business Analysis', 'MS Office'],
    logo: '/SimpliLearn_Logo.jpg',
    fileLinks: {
      pdf: '/certificates/business-analysis-basics.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Introduction to business analysis fundamentals, requirements gathering and documentation.'
  },
  {
    id: 'hp-business-email',
    title: 'Business Email',
    issuer: 'HP LIFE',
    issueDate: 'Nov 2024',
    category: 'Business & Soft Skills',
    skills: ['Email Writing', 'Communication'],
    logo: '/hplife_logo.jpg',
    fileLinks: {
      pdf: '/certificates/business-email.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Learned professional email etiquette and corporate communication standards.'
  },
  {
    id: 'hp-presentations',
    title: 'Effective Presentations',
    issuer: 'HP LIFE',
    issueDate: 'Nov 2024',
    category: 'Business & Soft Skills',
    skills: ['Presentation Skills', 'Communication'],
    logo: '/hplife_logo.jpg',
    fileLinks: {
      pdf: '/certificates/effective-presentations.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Strengthened skills in presenting information clearly and engagingly to diverse audiences.'
  },
  {
    id: 'hp-resume-jobinterview',
    title: 'Resume Writing and Job Interviewing',
    issuer: 'HP LIFE',
    issueDate: 'Nov 2024',
    credentialId: 'd68b677d-0a78-4cbd-86b7-a097869d40af',
    category: 'Business & Soft Skills',
    skills: ['Resume Writing', 'Interview Skills'],
    logo: '/hplife_logo.jpg',
    fileLinks: {
      pdf: '/certificates/resume-job-interviewing.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Learned resume writing, interview preparation and personal branding.'
  },
  {
    id: 'hp-it-business-success',
    title: 'IT for Business Success',
    issuer: 'HP LIFE',
    issueDate: 'Nov 2024',
    credentialId: '43ff1ce2-7521-46a9-94a7-53da63a949ab',
    category: 'Business & Soft Skills',
    skills: ['IT Strategy', 'Business Modeling'],
    logo: '/hplife_logo.jpg',
    fileLinks: {
      pdf: '/certificates/it-for-business-success.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Learned how to apply IT tools to improve business performance and planning.'
  },
  {
    id: 'hp-agile',
    title: 'Agile Project Management',
    issuer: 'HP LIFE',
    issueDate: 'Nov 2024',
    credentialId: '6455731d-7b15-4f8c-bcaa-09b842e18148',
    category: 'Business & Soft Skills',
    skills: ['Agile', 'Scrum', 'Leadership'],
    logo: '/hplife_logo.jpg',
    fileLinks: {
      pdf: '/certificates/agile-project-management.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Completed agile methodology foundation with Scrum and iterative delivery practices.'
  },
  {
    id: 'google-data-viz-intro',
    title: 'Introduction to Data Analysis using Microsoft Excel',
    issuer: 'Coursera',
    issueDate: '',
    category: 'Business & Soft Skills',
    skills: ['Excel', 'Data Cleaning'],
    logo: '/coursera_logo.jpg',
    fileLinks: {
      pdf: '/certificates/excel-intro-data-analysis.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Learned spreadsheet-based data analysis and visualization.'
  },
  {
    id: 'basic-computer-course',
    title: 'Basic Computer Course',
    issuer: 'basiccomputercourse.in',
    issueDate: 'Sep 2025',
    category: 'Business & Soft Skills',
    skills: ['Word', 'PowerPoint', 'Excel', 'Hardware Basics'],
    logo: '/skill_course_logo.jpg',
    fileLinks: {
      pdf: '/certificates/basic-computer-course.pdf',
      image: '',
      externalUrl: ''
    },
    description: 'Certified essential computer operations and Microsoft Office usage.'
  }
);

// Achievements / Events certificates (user-provided)
certificates.push(
  {
    id: 'cicada-expo',
    title: 'CICADA Project Expo',
    issuer: 'Atria Institute of Technology',
    issueDate: 'Nov 2025',
    category: 'Achievements / Events',
    logo: '/atria_institute_of_technology_logo.jpg',
    fileLinks: {
      pdf: '/certificates/cicada-project-expo.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Innovation', 'Presentation'],
    description: 'Presented a tech project at CICADA Expo demonstrating innovation and practical engineering.'
  },
  {
    id: 'cicada-bugoff',
    title: 'CICADA Bug Off',
    issuer: 'Atria Institute of Technology',
    issueDate: 'Nov 2024',
    category: 'Achievements / Events',
    logo: '/atria_institute_of_technology_logo.jpg',
    fileLinks: {
      pdf: '/certificates/cicada-bugoff.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Debugging', 'Problem Solving'],
    description: 'Participated in competitive debugging challenge hosted at Atria Institute of Technology.'
  },
  {
    id: 'bts-visitor',
    title: 'Bengaluru Tech Summit – Visitor Certificate',
    issuer: 'Bengaluru Tech Summit',
    issueDate: 'Nov 2024',
    category: 'Achievements / Events',
    logo: '/bengaluru_tech_summit_logo.jpg',
    fileLinks: {
      pdf: '/certificates/bts-visitor.pdf',
      image: '/certificates/bts-visitor.jpeg',
      externalUrl: ''
    },
    skills: ['Tech Community Awareness'],
    description: "Attended Asia's most prestigious tech summit and participated in exhibition sessions."
  }
);

// Cybersecurity & Networking certificates (user-provided)
certificates.push(
  {
    id: 'forage-deloitte-cyber',
    title: 'Deloitte Cyber Job Simulation',
    issuer: 'Forage',
    issueDate: 'Oct 2025',
    category: 'Cybersecurity & Networking',
    logo: '/theforage_logo.jpg',
    fileLinks: {
      pdf: '/certificates/deloitte-cyber-job-simulation.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Threat Analysis', 'Cyber Risk', 'Security Assessment'],
    description: 'Practical experience in cyber risk detection and mitigation using simulated enterprise scenarios.'
  },
  {
    id: 'nvidia-networking',
    title: 'Introduction to Networking',
    issuer: 'NVIDIA',
    issueDate: 'Dec 2024',
    credentialId: 'GUCZP5UWHWB9',
    category: 'Cybersecurity & Networking',
    logo: '/nvidia_logo.jpg',
    fileLinks: {
      pdf: '/certificates/nvidia-intro-networking.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Computer Networks', 'TCP/IP', 'Routing'],
    description: 'Learned foundational networking concepts for secure data communication.'
  },
  {
    id: 'skillindia-cyber',
    title: 'Cybersecurity',
    issuer: 'Skill India Digital Hub',
    issueDate: 'Feb 2024',
    category: 'Cybersecurity & Networking',
    logo: '/Skill_india.jpg',
    fileLinks: {
      pdf: '/certificates/skillindia-cybersecurity.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Cybersecurity Fundamentals', 'Network Protection'],
    description: 'Developed core cybersecurity understanding including basic network security practices.'
  },
  {
    id: 'udemy-infosec',
    title: 'Information Security',
    issuer: 'Udemy',
    issueDate: 'Jun 2024',
    category: 'Cybersecurity & Networking',
    logo: '/recruitment_certification_course_udemy_logo.jpg',
    fileLinks: {
      pdf: '/certificates/udemy-information-security.pdf',
      image: '',
      externalUrl: ''
    },
    skills: ['Information Security', 'Network Defense'],
    description: 'Gained awareness on securing digital systems and protecting sensitive information.'
  },
  {
    id: 'udemy-intro-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Udemy',
    issueDate: 'Nov 2024',
    category: 'Cybersecurity & Networking',
    credentialId: 'UC-55111643-62-4827-939-671e36390786',
    logo: '/recruitment_certification_course_udemy_logo.jpg',
    fileLinks: {
      pdf: '/certificates/udemy-intro-cybersecurity.pdf',
      image: '/certificates/udemy-intro-cybersecurity.jpg',
      externalUrl: ''
    },
    skills: ['Cybersecurity', 'Security Awareness'],
    description: 'Studied the basics of system security, network vulnerabilities, and security tools.'
  },
  {
    id: 'ibm-comptia',
    title: 'Preparation for CompTIA A+ Certification',
    issuer: 'IBM',
    issueDate: 'Dec 2024',
    category: 'Cybersecurity & Networking',
    logo: '/ibm_logo.jpg',
    fileLinks: {
      pdf: '/certificates/ibm-comptia-prep.pdf',
      image: '',
      externalUrl: ''
    },
    skills: [
      'Technical Support', 'Network Security', 'Troubleshooting',
      'Operating Systems', 'Hardware Repair'
    ],
    description: 'Studied fundamentals required for CompTIA A+ hardware and cybersecurity topics.'
  }
);
