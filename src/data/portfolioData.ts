/**
 * portfolioData.ts — Central data store for Sujith Khanna M's portfolio.
 *
 * Covers:
 *   - Hero, Profile Highlights, Education, Technical Skills
 *   - Professional Experience (Wabtec Corporation, City Union Bank)
 *   - Projects (CAN Bus Anomaly Detection, OSAT Predictive AI, GAN Accelerator, TinyML Power Management)
 *   - Publications, Certificates & Areas of Interest
 */

/* ---------- Types ---------- */

export interface Project {
  id: string
  title: string
  company?: string
  description: string[]
  techStack: string[]
  domain: string
  year: number
  period?: string
  githubLink?: string
}

export interface Internship {
  id: string
  title: string
  company?: string
  role?: string
  description: string[]
  techStack: string[]
  domain: string
  year: number
  period?: string
  githubLink?: string
}

export interface Publication {
  id: string
  title: string
  conference: string
  year: number
  period?: string
  description: string[]
  link?: string
}

export interface Certificate {
  id: string
  title: string
  organization: string
  year?: number
  period?: string
  description: string
}

export interface SocialLink {
  label: string
  url: string
}

export interface Education {
  id: string
  degree: string
  institution: string
  period: string
  cgpa: string
  focus?: string
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface Extracurricular {
  activity: string
}

/* ---------- Hero / Personal ---------- */

export const hero = {
  name: 'Sujith Khanna M',
  subtitle: 'M.Tech VLSI & Embedded Systems Student',
  location: 'Bangalore, India',
  highlights: [
    'RTL-to-GDSII Flow',
    'FPGA & SoC Acceleration',
    'Edge AI & TinyML',
    'Python EDA Automation',
  ],
  summary:
    'M.Tech graduate researcher at SRM Institute of Science & Technology with hands-on experience in RTL architecture, open-source RTL-to-GDSII silicon implementation, FPGA acceleration, and hardware–software co-design. Skilled in Verilog HDL, Python-based engineering automation, and EDA toolchains (Cadence Innovus, OpenROAD, Yosys, Vivado), with a strong focus on AI-integrated silicon design and intelligent hardware systems.',
  summaryPillars: [
    'RTL Design & Open-Source ASIC Flow (Yosys, ABC, OpenROAD, KLayout)',
    'FPGA Acceleration & SoC Co-Design (Xilinx Vivado, Vitis HLS, Zynq-7000)',
    'Edge AI & TinyML Optimization (PyTorch, TensorFlow Lite Micro, INT8)',
    'Python Engineering Automation & Intelligent Agent Workflows',
  ],
}

/* ---------- Social Links ---------- */

export const socialLinks: SocialLink[] = [
  {
    label: 'Email',
    url: 'mailto:sujithkhanna15@gmail.com',
  },
  {
    label: 'Phone',
    url: 'tel:+918778341433',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/search/results/all/?keywords=Sujith%20Khanna%20M',
  },
]

/* ---------- Education ---------- */

export const education: Education[] = [
  {
    id: 'mtech',
    degree: 'M. Tech — VLSI & Embedded Systems',
    institution: 'SRM Institute of Science & Technology, Tiruchirappalli',
    period: '2025 – 2027',
    cgpa: '',
    focus: 'Core Focus: RTL Architecture, ASIC Physical Implementation, FPGA SoC Acceleration & Edge AI Hardware.',
  },
  {
    id: 'btech',
    degree: 'B. Tech — EEE (Specialization in Smart Grid & Electric Vehicles)',
    institution: 'SASTRA Deemed University, Thanjavur',
    period: '2020 – 2024',
    cgpa: '',
    focus: 'Core Focus: Smart Grid Systems, Electric Vehicle Architectures, Power Electronics & Control Systems.',
  },
]

/* ---------- Technical Skills ---------- */

export const technicalSkills: SkillCategory[] = [
  {
    category: 'VLSI & EDA Tools',
    skills: ['Cadence Innovus', 'OpenROAD', 'Yosys', 'ABC', 'KLayout', 'RTL-to-GDSII'],
  },
  {
    category: 'Programming & HDL',
    skills: ['Verilog HDL', 'Python', 'C++'],
  },
  {
    category: 'FPGA Design & SoC',
    skills: ['Xilinx Vivado', 'Vitis HLS', 'Zynq-7000 SoC', 'Custom IP Integration'],
  },
  {
    category: 'Embedded Systems',
    skills: ['STM32', 'ARM', 'Keil µVision', 'Low-Power Modes'],
  },
  {
    category: 'Communication Protocols',
    skills: ['UART', 'SPI', 'TCP/IP', 'CAN Bus'],
  },
  {
    category: 'AI & Hardware Integration',
    skills: ['PyTorch', 'TinyML', 'TensorFlow Lite Micro', 'GANs'],
  },
  {
    category: 'Development Tools',
    skills: ['Linux', 'Git', 'GitLab', 'VS Code'],
  },
]

/* ---------- Professional Experience ---------- */

export const internships: Internship[] = [
  {
    id: 'wabtec-intern',
    title: 'Engineering Intern – Trip Optimizer',
    company: 'Wabtec Corporation • Bangalore',
    role: 'Engineering Intern',
    period: 'June 2026 – Present',
    year: 2026,
    description: [
      'Designed and developed a Python-based desktop application to automate software deployment for Trip Optimizer, replacing a largely manual process with a streamlined workflow.',
      'Integrated software package transfer, extraction, installation, and configuration selection into a unified automation application.',
      'Simplified simulator software loading operations into a few user-driven steps, standardizing provisioning and minimizing manual configuration errors.',
      'Demonstrated the automation tool to the Company President, receiving strong appreciation and directive for immediate integration across all simulator systems.',
      'Projected to save approximately 600 hours of manual loading effort across simulator platforms while accelerating engineering turnaround.',
      'Exploring and developing an AI agent for the Trip Optimizer platform to support intelligent engineering workflows.',
    ],
    techStack: ['Python', 'Desktop Automation', 'Simulator Provisioning', '~600 Hrs Saved', 'AI Agent', 'Trip Optimizer'],
    domain: 'Embedded',
  },
  {
    id: 'city-union-bank',
    title: 'Relationship Manager',
    company: 'City Union Bank • Chennai',
    role: 'Relationship Manager',
    period: 'August 2024 – January 2025',
    year: 2024,
    description: [
      'Managed retail and business banking client portfolios in Chennai, driving customer acquisition and relationship retention.',
      'Coordinated cross-functional banking operations, account onboarding, and financial product advisory.',
    ],
    techStack: ['Client Portfolio Management', 'Financial Advisory', 'Operations'],
    domain: 'Digital',
  },
]

/* ---------- Projects ---------- */

export const projects: Project[] = [
  {
    id: 'can-bus-anomaly',
    title: 'Design and Physical Implementation of a Hardware-Based CAN Bus Anomaly Detection Engine for Automotive ECUs',
    period: 'RTL-to-GDSII',
    year: 2026,
    description: [
      'Designed a hardware-based CAN traffic monitoring engine in Verilog HDL to detect message flooding, communication timeouts, and unknown ECU identifiers.',
      'Executed an open-source RTL-to-GDSII design flow using Yosys, ABC, OpenROAD, and KLayout—covering RTL synthesis, technology mapping, physical implementation, and layout generation.',
      'Achieved 260 mapped cells, 73 flip-flops, and zero final detailed routing violations.',
    ],
    techStack: ['Verilog HDL', 'Yosys', 'ABC', 'OpenROAD', 'KLayout'],
    domain: 'VLSI',
  },
  {
    id: 'osat-predictive-ai',
    title: 'Stage Aware Predictive AI with FPGA Realised Pre-Packaging Fault Elimination in OSAT',
    period: 'FPGA + AI',
    year: 2026,
    description: [
      'Developed an AI-based OSAT pre-packaging fault detection framework achieving 94.2% classification accuracy.',
      'Implemented FPGA-ready fault classification logic in Verilog HDL using Xilinx Vivado, achieving simulation accuracy with low hardware resource utilization.',
    ],
    techStack: ['Python', 'Verilog', 'Xilinx Vivado'],
    domain: 'ML',
  },
  {
    id: 'gan-zynq-accelerator',
    title: 'Design and Implementation of a GAN Inference Accelerator Using a Zynq FPGA SoC',
    period: 'Zynq-7000 SoC',
    year: 2026,
    description: [
      'Developed a GAN inference accelerator on a Xilinx Zynq-7000 FPGA SoC using Vivado and custom IP integration.',
      'Implemented PyTorch GAN inference in RTL, demonstrating practical hardware–software co-design for Edge AI workloads.',
    ],
    techStack: ['PyTorch', 'Verilog', 'Xilinx Vivado', 'Zynq-7000'],
    domain: 'VLSI',
  },
  {
    id: 'tinyml-power-management',
    title: 'AI Assisted Dynamic Power Management in Embedded System using TinyML',
    period: 'Edge AI / STM32',
    year: 2026,
    description: [
      'Developed a TinyML-based dynamic power management system for STM32 microcontrollers, achieving ~97% accuracy in predicting Active, Sleep, and Stop modes.',
      'Deployed the model using TensorFlow Lite Micro with INT8 quantization, achieving a ~3.5 KB model footprint for memory-efficient edge inference.',
    ],
    techStack: ['Python', 'TensorFlow Lite Micro', 'STM32', 'INT8 Quantization'],
    domain: 'Embedded',
  },
  {
    id: 'ilc-hybrid-microgrid',
    title: 'Interlinking Converter for Hybrid Microgrid',
    period: 'B.Tech • Smart Grid',
    year: 2024,
    description: [
      'Developed an interlinking converter (ILC) for enhanced power transfer between AC and DC grids in hybrid microgrids.',
      'Improved power transfer reliability during islanded operation of the microgrid system.',
    ],
    techStack: ['Hybrid Microgrid', 'Interlinking Converter (ILC)', 'AC/DC Power Transfer', 'Islanded Control'],
    domain: 'Analog',
  },
  {
    id: 'cnn-action-detection',
    title: 'CNN Framework for Advanced Real-time Action Detection System',
    period: 'B.Tech • Computer Vision',
    year: 2024,
    description: [
      'Developed a CNN-based action detection system for monitoring worker activities in an industrial assembly line.',
      'Classified operations including screwing, gluing, and panel fitting.',
    ],
    techStack: ['Python', 'CNN', 'Computer Vision', 'Real-Time Action Detection'],
    domain: 'ML',
  },
]

/* ---------- Publications ---------- */

export const publications: Publication[] = [
  {
    id: 'osat-fault-elimination',
    title: 'Stage Aware Predictive AI with FPGA Realized Pre-Packaging Fault Elimination in OSAT',
    conference: 'FPGA & OSAT Predictive AI',
    period: '09/2026',
    year: 2026,
    description: [
      'Proposed a stage-aware predictive AI framework for pre-packaging fault elimination in OSAT manufacturing pipelines (94.2% classification accuracy).',
      'Realized hardware-efficient fault classification in Verilog HDL on Xilinx Vivado with low FPGA resource utilization.',
    ],
  },
  {
    id: 'stm32-face-recognition',
    title: 'Neural-Network-Free Face Recognition on STM32 using a Lightweight Embedded Vision Framework',
    conference: 'Embedded Vision & Edge Systems',
    period: '05/2026',
    year: 2026,
    description: [
      'Designed a neural-network-free face recognition pipeline tailored for resource-constrained STM32 microcontrollers.',
      'Demonstrated lightweight embedded vision inference without deep neural network compute or memory overhead.',
    ],
  },
]

/* ---------- Certificates ---------- */

export const certificates: Certificate[] = [
  {
    id: 'rtl-odyssey-cadence',
    title: 'RTL Odyssey: Voyage to Silicon via CADENCE with 90nm TechLib',
    organization: 'SASTRA University',
    description: 'Hands-on RTL-to-silicon ASIC design flow using Cadence EDA tools with 90nm TechLib.',
  },
  {
    id: 'vlsi-rtl-to-gds',
    title: 'VLSI Design Flow RTL to GDS',
    organization: 'ChipXpert',
    description: 'End-to-end VLSI physical design flow covering RTL synthesis through GDSII layout generation.',
  },
  {
    id: 'vlsi-nielit',
    title: 'VLSI For Beginners',
    organization: 'NIELIT Calicut',
    description: 'Foundational concepts in VLSI design, digital hardware architecture, and HDL workflows.',
  },
  {
    id: 'embedded-nielit',
    title: 'Embedded For Beginners',
    organization: 'NIELIT Calicut',
    description: 'Foundational embedded systems programming, microcontroller architecture, and peripheral interfacing.',
  },
  {
    id: 'ris-srmist',
    title: 'Enhancing Wireless Coverage with Reconfigurable Intelligent Surfaces',
    organization: 'SRMIST',
    description: 'Technical certification on Reconfigurable Intelligent Surfaces (RIS) for wireless coverage enhancement.',
  },
  {
    id: 'ml-python-udemy',
    title: 'ML with Python',
    organization: 'UDEMY',
    description: 'Supervised and unsupervised machine learning algorithms and pipelines implemented in Python.',
  },
  {
    id: 'solar-cells-coursera',
    title: 'Introduction to Solar Cells',
    organization: 'COURSERA',
    description: 'Fundamentals of photovoltaic device physics and solar cell engineering.',
  },
  {
    id: 'inplant-southern-railway',
    title: 'Inplant Training at Southern Railway, Golden Rock Workshop',
    organization: 'Southern Railway',
    description: 'Industrial inplant training at Golden Rock Workshop, Southern Railway.',
  },
  {
    id: 'creative-problem-solving',
    title: 'Creative Problem solving, logical and critical thinking',
    organization: 'UDEMY',
    description: 'Structured problem solving, logical reasoning, and analytical decision-making.',
  },
]

/* ---------- Areas of Interest ---------- */

export const extracurriculars: Extracurricular[] = [
  { activity: 'AI Agents for EDA & Engineering Workflows' },
  { activity: 'Agentic VLSI Design & Verification' },
  { activity: 'Digital IC Design & RTL Architecture' },
  { activity: 'ASIC RTL-to-GDSII Implementation' },
  { activity: 'FPGA & SoC Acceleration' },
  { activity: 'Hardware–Software Co-Design' },
  { activity: 'AI-Driven Hardware & Edge Inference' },
]

/* ---------- Domain colors (for card accents) ---------- */

export const domainColors: Record<string, string> = {
  Embedded: '#34d399',
  VLSI: '#818cf8',
  ML: '#fbbf24',
  Analog: '#f472b6',
  Digital: '#22d3ee',
}
