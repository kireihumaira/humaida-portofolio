export interface PortfolioItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: string;
  description: string;
  highlights: string[];
  skills: string[];
  images: string[];
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  category: string;
  year: string;
  image?: string;
  file?: string;
}

export const profile = {
  name: "Humaida",
  role: "Assistant Electrical Engineer",
  company: "Shinryo Corporation",
  location: "Indonesia",
  image: "/images/profile/profile.jpg",
  linkedin: "https://linkedin.com/in/humaidabarna",
  resume: "/documents/Humaida-CV.pdf",

  about:
    "Electrical Engineering graduate specializing in control systems, with hands-on experience in instrumentation, industrial automation, power plant maintenance, and renewable energy. My interests include predictive maintenance, intelligent control systems, and practical engineering solutions.",
};

export const experiences: PortfolioItem[] = [
  {
    id: "shinryo",
    title: "Assistant Electrical Engineer",
    organization: "Shinryo Corporation",
    period: "Present",
    category: "Electrical Engineering",
    description:
      "Currently working as an Assistant Electrical Engineer at Shinryo Corporation.",
    highlights: [],
    skills: ["Electrical Engineering"],
    images: [],
  },
  {
    id: "kentford",
    title: "Sales Engineer Intern",
    organization: "PT Kentford Indonesia",
    period: "May 2026 — Aug 2026",
    category: "Technical Sales",
    description:
      "Supported technical sales and business development activities for Singapower Generator Sets across Indonesia.",
    highlights: [
      "Supported technical inquiries from over 50 clients.",
      "Engaged more than 10 prospective business partners.",
      "Coordinated technical and commercial proposals for procurement activities.",
    ],
    skills: [
      "Generator Sets",
      "Technical Sales",
      "B2B",
      "Procurement",
    ],
    images: [],
  },
  {
    id: "pln-ip",
    title: "Instrumentation & Control Engineer Intern",
    organization: "PLN Indonesia Power UBP Priok",
    period: "Sep 2025 — Jan 2026",
    category: "Instrumentation & Control",
    description:
      "Supported instrumentation and control maintenance for gas turbines, steam turbines, HRSG, and balance of plant systems.",
    highlights: [
      "Performed sensor and transmitter calibration.",
      "Supported PLC, DCS, SCADA, and HMI monitoring.",
      "Analyzed P&ID and instrument loop diagrams.",
      "Supported PID control loop troubleshooting.",
      "Worked with control valves and HART communicators.",
    ],
    skills: [
      "PLC",
      "DCS",
      "SCADA",
      "HMI",
      "Instrumentation",
      "PID",
    ],
    images: [],
  },
  {
    id: "pln-emi",
    title: "Electrical Engineer Intern",
    organization: "PLN Energy Management Indonesia",
    period: "Feb 2025 — Mar 2025",
    category: "Energy Engineering",
    description:
      "Contributed to energy audits, solar power feasibility studies, and sustainable energy engineering.",
    highlights: [
      "Developed solar power plant feasibility studies.",
      "Analyzed power plant operational data.",
      "Prepared technical reports and energy consumption analysis.",
    ],
    skills: [
      "Energy Audit",
      "Solar Power",
      "Data Analysis",
    ],
    images: [],
  },
  {
    id: "laboratory",
    title: "Laboratory Assistant Coordinator",
    organization: "Physics Laboratory — Institut Teknologi PLN",
    period: "Sep 2023 — Jun 2025",
    category: "Academic & Leadership",
    description:
      "Coordinated physics laboratory activities and supervised laboratory assistants.",
    highlights: [
      "Supervised a team of 40 laboratory assistants.",
      "Coordinated laboratory activities across five classes.",
      "Managed operational budgets and financial reporting.",
    ],
    skills: [
      "Leadership",
      "Laboratory Management",
      "Team Coordination",
    ],
    images: [],
  },
];

export const projects: PortfolioItem[] = [
  {
    id: "ehc",
    title: "EHC Anomaly Detection",
    organization: "Institut Teknologi PLN",
    period: "2026",
    category: "Artificial Intelligence",
    description:
      "Developed a hybrid CNN-LSTM deep learning model to detect anomalies in the Gas Turbine Electro-Hydraulic Converter (EHC) system using operational data from a power plant. The research involved industrial data preprocessing, feature analysis, model development, and performance evaluation to identify abnormal operating patterns and support predictive maintenance. Focused on integrating deep learning techniques with industrial control system data to enhance equipment condition monitoring and operational reliability.",
    highlights: [
      "Industrial time-series analysis.",
      "Hybrid CNN-LSTM architecture.",
      "Predictive maintenance applications.",
    ],
    skills: ["Python", "CNN", "LSTM", "Deep Learning"],
    images: [
        "/images/projects/ehc/cover.jfif",
        "/images/projects/ehc/01.jfif",
        "/images/projects/ehc/02.jfif",
    ],
  },
  {
    id: "benosan",
    title: "BENOSAN",
    organization: "PERTAMUDA",
    period: "2025",
    category: "Artificial Intelligence",
    description:
      "Selected among the Top 25 participants in the Energy Optimization subfield with BENOSAN: Sensor and AI-Based Gasoline Quality Detector for Motorcycle Engine Protection, focusing on sensor technology and AI-based energy optimization.",
    highlights: ["Lead Researcher"],
    skills: ["Sensors", "Artificial Intelligence"],
    images: [
        "/images/projects/benosan/cover.jfif",
        "/images/projects/benosan/01.jfif",
    ],
  },
  {
    id: "satria",
    title: "SATRIA",
    organization: "Institut Teknologi PLN",
    period: "2025",
    category: "Renewable Energy",
    description:
      "Developed an innovative solar-powered monorail transportation concept to improve agricultural mobility and facilitate the transportation of farming products in terraced agricultural areas. The project focused on renewable energy integration, sustainable transportation, and engineering solutions to overcome challenging terrain and improve agricultural logistics.",
    highlights: ["Student Research Challenge"],
    skills: ["Solar Energy", "Engineering Design"],
    images: [
        "/images/projects/satria/cover.jfif",
        "/images/projects/satria/01.jfif",
        "/images/projects/satria/02.jfif",
        "/images/projects/satria/03.jfif",
        "/images/projects/satria/04.jfif",
    ],
  },
  {
    id: "gorobot",
    title: "GoroBot",
    organization: "Institut Teknologi PLN",
    period: "2025",
    category: "Robotics & IoT",
    description:
      "Developed a hybrid solar-powered IoT-based robotic system designed for drainage cleaning and flood mitigation. The project integrated renewable energy technology, electrical and electronic components, and IoT-based monitoring to support automated drainage maintenance and improve flood prevention efforts. Focused on sustainable energy utilization, hardware integration, and practical engineering solutions for environmental challenges.",
    highlights: ["Student Research Challenge"],
    skills: ["IoT", "Robotics", "Solar Energy"],
    images: [
        "/images/projects/gorobot/cover.jfif",
        "/images/projects/gorobot/01.jfif",
        "/images/projects/gorobot/02.jfif",
        "/images/projects/gorobot/03.jfif",
    ],
  },
  {
    id: "security",
    title: "Automatic Door Security",
    organization: "Institut Teknologi PLN",
    period: "2025",
    category: "Embedded Systems",
    description:
      "ESP32-based automatic door security system with fingerprint recognition.",
    highlights: ["Project Manager"],
    skills: ["ESP32", "Embedded Systems"],
    images: [],
  },
  {
    id: "hybrid-energy",
    title: "Hybrid Solar–Wind Energy",
    organization: "SOTECH — Pertamina",
    period: "2024",
    category: "Renewable Energy",
    description:
      "Sustainable agricultural energy innovation combining solar and wind power.",
    highlights: ["Lead Researcher"],
    skills: ["Solar Power", "Wind Power"],
    images: [],
  },
  {
    id: "irrigation",
    title: "Automatic Plant Irrigation",
    organization: "Institut Teknologi PLN",
    period: "2024",
    category: "Industrial Automation",
    description:
      "Automatic plant irrigation system based on the Omron CP2E-N PLC.",
    highlights: ["Lead Researcher"],
    skills: ["PLC", "Automation", "Omron"],
    images: [],
  },
  {
    id: "aerosolar",
    title: "Aerosolar",
    organization: "PKM Karsa Cipta",
    period: "2024",
    category: "Renewable Energy",
    description:
      "Contributed to the research and development of Aerosolar, a hybrid renewable energy prototype integrating wind and solar power sources to provide environmentally friendly lighting for small alleyways. Involved in renewable energy integration, electrical system design, component selection, and prototype development. The project aimed to explore a sustainable and energy-efficient lighting solution for areas with limited access to conventional electricity.",
    highlights: ["Research Team Member"],
    skills: ["Renewable Energy", "Prototyping"],
    images: [
        "/images/projects/aerosolar/cover.jfif",
        "/images/projects/aerosolar/01.jfif",
        "/images/projects/aerosolar/02.jfif",
        "/images/projects/aerosolar/03.jfif",
    ],
  },
  {
    id: "street-lighting",
    title: "Solar Street Lighting",
    organization: "HME IT PLN",
    period: "2024",
    category: "Renewable Energy",
    description:
      "Solar power system installation for campus street lighting.",
    highlights: ["Team Member"],
    skills: ["Solar Power", "Electrical Installation"],
    images: [],
  },
  {
    id: "micro-hydro",
    title: "Micro-Hydropower Prototype",
    organization: "Universitas Borobudur",
    period: "2023",
    category: "Renewable Energy",
    description:
      "Micro-hydropower prototype utilizing irrigation water to support energy independence in Oksibil, Papua.",
    highlights: ["Lead Researcher"],
    skills: ["Hydropower", "Engineering Design"],
    images: [],
  },
];

export const education = {
  university: "Institut Teknologi PLN",
  degree: "Bachelor of Electrical Engineering",
  specialization: "Control Systems",
  period: "2022 — 2026",
  gpa: "3.80 / 4.00",
  scholarship: "PLN Merit Scholarship Recipient",
};

export const organizations = [
  {
    name: "Brajamusti Formula Team",
    role: "Human Resources",
    period: "Mar 2025 — Feb 2026",
    description: "Coordinated administration and development of 25 team members.",
  },
  {
    name: "BEM IT PLN",
    role: "Ministry of Innovation and Technology",
    period: "Mar 2024 — Feb 2025",
    description: "Supervised eight staff members and coordinated technology events.",
  },
  {
    name: "HME IT PLN",
    role: "Science and Technology Department",
    period: "Mar 2023 — Feb 2024",
    description: "Developed educational programs and coordinated an industrial visit to Krakatau Steel.",
  },
];

export const skillGroups = [
  {
    title: "Instrumentation & Control",
    skills: [
      "PLC Programming",
      "SCADA",
      "DCS",
      "HMI",
      "Sensor Calibration",
      "PID Control",
      "P&ID",
    ],
  },
  {
    title: "Electrical & Energy",
    skills: [
      "Electrical Installation",
      "Renewable Energy",
      "Energy Audit",
      "Power Plant Maintenance",
    ],
  },
  {
    title: "Software & Technology",
    skills: [
      "Python",
      "TensorFlow",
      "MATLAB",
      "Simulink",
      "AutoCAD",
      "Arduino",
      "CX-Programmer",
    ],
  },
];

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Senior Control & Instrumentation Equipment Maintenance Technician — Level 3",
    issuer: "",
    category: "Professional",
    year: "",
    image: "/certificates/ujikom.jpg",
    file: "/certificates/ujikom.jpg",
  },
    {
    id: 2,
    title: "English Language Test — Score 630",
    issuer: "Language Development Center Institut Teknologi PLN",
    category: "Language",
    year: "2025",
    image: "/certificates/elt.jpg",
    file: "/certificates/elt.jpg",
    },
  {
    id: 3,
    title: "Microsoft Office Specialist",
    issuer: "",
    category: "Professional",
    year: "",
    image: "/certificates/mos.jpg",
    file: "/certificates/mos.jpg",
  },
  {
    id: 4,
    title: "Industrial Internship Certificate",
    issuer: "PLN Indonesia Power",
    category: "Internship",
    year: "",
    image: "/certificates/ip.jpg",
    file: "/certificates/ip.jpg",
  },
  {
    id: 5,
    title: "Internship Certificate",
    issuer: "PLN Energy Management Indonesia",
    category: "Internship",
    year: "",
    image: "/certificates/emi.jpg",
    file: "/certificates/emi.jpg",
  },
  {
    id: 6,
    title: "ONMIPA Mathematics Competition",
    issuer: "Institut Teknologi PLN",
    category: "Awards",
    year: "2023",
    image: "/certificates/onmipa.jpg",
    file: "/certificates/onmipa.jpg",
  },
  {
    id: 7,
    title: "LKT-GI Competition",
    issuer: "Universitas Borobudur",
    category: "Awards",
    year: "2023",
    image: "/certificates/lktigi.jpg",
    file: "/certificates/lktigi.jpg",
  },
  {
    id: 8,
    title: "Laboratory Assistant Certificate",
    issuer: "Institut Teknologi PLN",
    category: "Leadership",
    year: "",
    image: "/certificates/aslab.jpg",
    file: "/certificates/aslab.jpg",
  },
  {
    id: 9,
    title: "Science and Technology Department",
    issuer: "HME IT PLN",
    category: "Leadership",
    year: "",
    image: "/certificates/hme.jpg",
    file: "/certificates/hme.jpg",
  },
  {
    id: 10,
    title: "Organizational Certificate",
    issuer: "BEM IT PLN",
    category: "Leadership",
    year: "",
    image: "/certificates/bem.jpg",
    file: "/certificates/bem.jpg",
  },
];
