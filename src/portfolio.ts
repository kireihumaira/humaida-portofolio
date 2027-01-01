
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
  homeSlot?: "featured" | "highlight" | "current" | "regular";
  featured?: boolean;

  presentation?: {
    slides: string[];
    pdf?: string;
  };
}



export interface Certificate {
  id: string | number;
  title: string;
  issuer: string;
  category: string;
  year: string;
  image?: string;
  file?: string;
  pages?: string[];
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
      "Currently working as an Assistant Electrical Engineer at PT Shinryo Indonesia, an MEP (Mechanical, Electrical, and Plumbing) contractor. Involved in electrical system design, lighting calculations, illumination analysis, and Building Management System (BMS) integration, supporting the development of efficient and reliable building electrical systems.",

    highlights: [
      "Performed lighting calculations and illumination analysis using DIALux evo to evaluate lux levels and ensure compliance with lighting standards.",
      "Supported the development and optimization of lighting designs for building electrical systems.",
      "Assisted in the design, coordination, and technical evaluation of electrical systems, including lighting and speaker installations.",
      "Supported electrical system integration in accordance with Mechanical, Electrical, and Plumbing (MEP) project requirements.",
      "Assisted in the design, coordination, and integration of Building Management System (BMS) components.",
      "Supported the monitoring and control of building electrical systems to improve operational efficiency.",
    ],

    skills: [
      "DIALux evo",
      "Lighting Design",
      "Illumination Analysis",
      "Lux Calculation",
      "Electrical System Design",
      "MEP Engineering",
      "Building Management System (BMS)",
      "Electrical System Integration",
      "Electrical Coordination",
    ],

    images: [
         "/images/experience/shinryo/cover.jpeg",
    ],
  },
  {
    id: "kentford",
    title: "Sales Engineer Intern",
    organization: "PT Kentford Indonesia",
    period: "May 2026 — Aug 2026",
    category: "Technical Sales",
    
    description:
      "Supported technical sales and business development for Singapower Generator Sets across Indonesia, combining engineering design, client consultation, B2B partnership development, and tender management to deliver solutions aligned with customer requirements and engineering standards.",

    highlights: [
      "Managed sales and technical inquiries for Singapower Generator Sets, supporting clients across Indonesia.",
      "Developed generator set layout drawings using AutoCAD in accordance with client requirements and engineering standards.",
      "Established B2B relationships with prospective distributors, dealers, and project partners across Sumatra and Java.",
      "Managed tender and procurement activities for state-owned enterprise (BUMN) projects.",
      "Coordinated the preparation and submission of technical and commercial proposals.",
    ],

    skills: [
      "AutoCAD",
      "Technical Sales",
      "Generator Sets",
      "B2B Business Development",
      "Tender Management",
      "Procurement",
      "Technical Documentation",
      "Client Relations",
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
    images: [
      "/images/experience/pln-ip/cover.JPG",
      "/images/experience/pln-ip/01.jpg",
      "/images/experience/pln-ip/02.jpg",
    ],
  },
  {
    id: "pln-emi",
    title: "Electrical Engineer Intern",
    organization: "PLN Energy Management Indonesia",
    period: "Feb 2025 — Mar 2025",
    category: "Energy Engineering",
    
    description:
      "Contributed to electrical engineering projects at PT PLN Energy Management Indonesia, focusing on solar power plant feasibility studies, power plant performance evaluation, and technical documentation to support operational efficiency and renewable energy development within the PLN Group.",

    highlights: [
      "Developed technical studies for solar power plant (PLTS) installations, focusing on system feasibility and engineering design.",
      "Processed and analyzed power plant audit data within the PLN Group.",
      "Evaluated operational efficiency and system performance based on power plant audit findings.",
      "Prepared comprehensive technical reports and engineering documentation.",
      "Supported engineering projects through technical analysis and documentation aligned with industrial operational standards.",
    ],

    skills: [
      "Solar Power Systems",
      "Renewable Energy",
      "Feasibility Studies",
      "Engineering Design",
      "Power Plant Audit",
      "Data Analysis",
      "Performance Evaluation",
      "Technical Reporting",
    ],

    images: [
      "/images/experience/emi/cover.jfif",
    ],
  },
  {
    id: "laboratory",
    title: "Laboratory Assistant Coordinator",
    organization: "Physics Laboratory — Institut Teknologi PLN",
    period: "Sep 2023 — Jun 2025",
    category: "Academic & Leadership",
    description:
       "Facilitated physics laboratory sessions and coordinated laboratory operations at Institut Teknologi PLN. Responsibilities included technical equipment calibration, student guidance, practicum report evaluation, and supervision of laboratory assistants to ensure effective laboratory activities and academic excellence.",
    highlights: [
      "Supervised and coordinated a team of 40 laboratory assistants.",
      "Coordinated laboratory activities across five classes.",
      "Managed laboratory equipment calibration and measurement instrumentation.",
      "Provided conceptual and practical guidance to students during physics laboratory sessions.",
      "Evaluated student practicum reports and provided academic feedback.",
      "Facilitated laboratory sessions covering electricity, waves, optics, mechanics, fluids, and heat.",
      "Managed operational budgets and financial reporting.",
],
    skills: [
      "Test & Measurement Instrumentation",
      "Equipment Calibration",
      "Laboratory Management",
      "Technical Instruction",
      "Leadership",
      "Team Coordination",
      "Financial Administration",
    ],
    images: [
      "/images/experience/laboratory/cover.jfif",
      "/images/experience/laboratory/01.jfif",
    ],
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
        "/images/projects/gorobot/cover.jpeg",
        "/images/projects/gorobot/01.jfif",
        "/images/projects/gorobot/02.jfif",
        "/images/projects/gorobot/03.jfif",
        "/images/projects/gorobot/04.jfif",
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
    images: [
        "/images/projects/door/cover.JPG",
    ],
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
    images: [
        "/images/projects/irrigation/cover.jpeg",
        "/images/projects/irrigation/01.jpeg",
        "/images/projects/irrigation/02.jpeg",
        "/images/projects/irrigation/03.jpeg",
    ],

    
    presentation: {
      slides: Array.from(
        { length: 9 },
        (_, index) =>
          `${import.meta.env.BASE_URL}images/projects/irrigation/slides/Slide${index + 1}.PNG`
      ),

      pdf: `${import.meta.env.BASE_URL}documents/projects/irrigation.pdf`,
    },


      },

  {
    id: "aerosolar",
    title: "Aerosolar — Hybrid Solar & Wind Energy",
    organization: "PKM Karsa Cipta",
    period: "2024",
    category: "Renewable Energy",
    description:
      "Contributed to the research and development of Aerosolar, a hybrid renewable energy prototype integrating wind and solar power sources to provide environmentally friendly lighting for small alleyways. Involved in renewable energy integration, electrical system design, component selection, and prototype development. The project aimed to explore a sustainable and energy-efficient lighting solution for areas with limited access to conventional electricity.",
    highlights: [
        "Research Team Member",
        "Recipient of national PKM-KC funding in 2024.",
        "Developed a hybrid solar and wind energy prototype.",
        "Designed a renewable energy solution for environmentally friendly alleyway lighting.",
      ],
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
    title: "Industrial Internship Certificate",
    issuer: "PLN Indonesia Power",
    category: "Internship",
    year: "",
    image: "/certificates/ip.jpg",
    file: "/certificates/ip.jpg",
  },
  {
    id: 4,
    title: "Internship Certificate",
    issuer: "PLN Energy Management Indonesia",
    category: "Internship",
    year: "",
    image: "/certificates/emi.jpg",
    file: "/certificates/emi.jpg",
  },
  {
    id: 5,
    title: "ONMIPA Mathematics Competition",
    issuer: "Institut Teknologi PLN",
    category: "Awards",
    year: "2023",
    image: "/certificates/onmipa.jpg",
    file: "/certificates/onmipa.jpg",
  },
  {
    id: 6,
    title: "LKT-GI Competition",
    issuer: "Universitas Borobudur",
    category: "Awards",
    year: "2023",
    image: "/certificates/lktigi.jpg",
    file: "/certificates/lktigi.jpg",
  },
  {
    id: 7,
    title: "Laboratory Assistant Certificate",
    issuer: "Institut Teknologi PLN",
    category: "Leadership",
    year: "",
    image: "/certificates/aslab.jpg",
    file: "/certificates/aslab.jpg",
  },
  {
    id: 8,
    title: "Science and Technology Department",
    issuer: "HME IT PLN",
    category: "Leadership",
    year: "",
    image: "/certificates/hme.jpg",
    file: "/certificates/hme.jpg",
  },
  {
    id: 9,
    title: "Organizational Certificate",
    issuer: "BEM IT PLN",
    category: "Leadership",
    year: "",
    image: "/certificates/bem.jpg",
    file: "/certificates/bem.jpg",
  },


{
  id: 10,
  title: "PLN Merit Scholarship Recipient",
  issuer: "Institut Teknologi PLN",
  category: "Scholarship",
  year: "2023",

  image: "/certificates/beasiswa/page-1.jpg",

  pages: [
    `${import.meta.env.BASE_URL}certificates/beasiswa/page-1.jpg`,
    `${import.meta.env.BASE_URL}certificates/beasiswa/page-2.jpg`,
    `${import.meta.env.BASE_URL}certificates/beasiswa/page-3.jpg`,
    `${import.meta.env.BASE_URL}certificates/beasiswa/page-4.jpg`,
  ],
},

{
  id: 11,
  title: "PKM-KC Funding Recipient — Aerosolar",
  issuer: "Ditjen Diktiristek – Kemendikbudristek",
  category: "Awards",
  year: "2024",
  image: "/certificates/pkm.jpg",
  file: "/certificates/pkm.jpg",
},

];


export const volunteering: PortfolioItem[] = [
  {
    id: "motion-ime",
    title: "Fan Meet Crew",
    organization: "Motion Ime Corp",
    period: "Dec 2025",
    category: "Arts & Culture",

    description:
      "Supported fan meeting operations at Motion Ime Festival, coordinating artist interactions, booth activities, and communication between international guests and attendees.",

    highlights: [
      "Managed fan meeting booth operations for artists including KLP48, SPICYUUU, and influencers.",
      "Facilitated communication between international guests and attendees using English.",
      "Coordinated attendee queues and fan meeting activities.",
      "Supported an organized and seamless meet-and-greet experience.",
    ],

    skills: [
      "Event Operations",
      "English Communication",
      "Crowd Management",
      "Teamwork",
      "Interpersonal Communication",
    ],

    images: [
      "/images/volunteering/motion-ime/cover.jfif",
    ],
  },

  {
    id: "cakra",
    title: "Head of Event Division",
    organization: "Cakra Abhipraya Responsif",
    period: "Oct 2024 — Jan 2025",
    category: "Education & Community Service",

    description:
      "Developed the educational event concept 'Dream Big Create Bigger' for children in the Cilincing bridge area, North Jakarta, with the aim of improving educational access and encouraging children's motivation to learn.",

    highlights: [
      "Developed the concept for the Dream Big Create Bigger educational initiative.",
      "Led event planning for community-based educational activities.",
      "Supported educational outreach for children in Cilincing, North Jakarta.",
      "Participated in activities commemorating International Education Day.",
      "Visited Rumah Belajar Merah Putih as part of community engagement activities.",
    ],

    skills: [
      "Event Planning",
      "Leadership",
      "Community Engagement",
      "Creative Concept Development",
      "Team Coordination",
    ],

    images: [
      "/images/volunteering/cakra/cover.jfif",
      "/images/volunteering/cakra/01.jfif",
      "/images/volunteering/cakra/02.jfif",
    ],
  },

  {
    id: "green-energy",
    title: "Master of Ceremonies — Green Energy Education",
    organization: "Institut Teknologi PLN",
    period: "Sep 2024",
    category: "Education & Sustainability",

    description:
      "Served as Master of Ceremonies for a green energy education program at SMAIT ALMAKA, Jakarta, organized alongside the Faculty of Electricity and Renewable Energy (FKET), Institut Teknologi PLN.",

    highlights: [
      "Hosted the green energy education program at SMAIT ALMAKA.",
      "Coordinated the event flow and communication between lecturers and students.",
      "Helped present sustainability concepts in an engaging and accessible manner.",
      "Facilitated communication throughout the educational program.",
    ],

    skills: [
      "Public Speaking",
      "Event Hosting",
      "Communication",
      "Sustainability Education",
      "Event Coordination",
    ],

    images: [
      "/images/volunteering/green-energy/cover.jfif",
      "/images/volunteering/green-energy/01.jfif",
    ],
  },

  {
    id: "renewable-energy",
    title: "Master of Ceremonies — Renewable Energy Education",
    organization: "Institut Teknologi PLN",
    period: "Sep 2023",
    category: "Education & Renewable Energy",

    description:
      "Served as Master of Ceremonies for a community service initiative at MA Negeri 1 Serang, led by the Faculty of Electricity and Renewable Energy (FKET), focusing on renewable energy education.",

    highlights: [
      "Hosted a renewable energy education program at MA Negeri 1 Serang.",
      "Organized the flow of the community service event.",
      "Facilitated communication between expert lecturers and students.",
      "Helped make sustainable energy concepts accessible and engaging for students.",
    ],

    skills: [
      "Public Speaking",
      "Event Hosting",
      "Renewable Energy Education",
      "Communication",
      "Community Engagement",
    ],

    images: [
      "/images/volunteering/renewable-energy/cover.jfif",
      "/images/volunteering/renewable-energy/01.jfif",
    ],
  },
];

// Resolve local public assets for both localhost and subdirectory hosting.
function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL;
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith(base)) {
    return path;
  }
  return base + path.replace(/^\/+/, "");
}

profile.image = publicAsset(profile.image);
profile.resume = publicAsset(profile.resume);

[...experiences, ...projects, ...volunteering].forEach((item) => {
  item.images = item.images.map(publicAsset);
});

certificates.forEach((item) => {
  if (item.image) item.image = publicAsset(item.image);
  if (item.file) item.file = publicAsset(item.file);
});
