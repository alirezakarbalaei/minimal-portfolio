const navLinks = [
   {
      id: "experiences",
      title: "Experiences",
   },
   {
      id: "about",
      title: "Profile",
   },
   {
      id: "art",
      title: "Skills",
   },
   {
      id: "contact",
      title: "Contact",
   },
];

const experiences = [
   {
      name: "ADM Logistics Group (Balam Logistics)",
      period: "2023 - Dec 2025",
      type: "Full Time | On Site",
      tech: "NEXTJS, TYPESCRIPT, ZUSTAND",
      description: "Built data-heavy dashboards and operational workflows for logistics ERP. Reduced pressure on business manual workflows by 63% through optimized dashboards and automated processes. Implemented PWAs with real-time updates, push notifications, and live fleet maps (OpenStreetMap + Leaflet). Streamlined delivery pipeline with Git flow, CI/CD, and release management.",
   },
   {
      name: "Badbadak Haft Aseman (Landrocker - LRT Token)",
      period: "2022 – 2023",
      type: "Full Time | On Site",
      tech: "NEXTJS, TYPESCRIPT, ZUSTAND, META MASK",
      description: "Supported up to ~4,000 concurrent players during peak activity. Developed a B2C blockchain game and token, launched on Steam and Binance. Collaborated with cross-functional teams to deliver scalable frontend architecture.",
   },
   {
      name: "Parax Co",
      period: "2021 – 2022",
      type: "Full Time | On Site",
      tech: "NEXTJS, TYPESCRIPT, RTK",
      description: "Developed admin panels and CMSs for Sarmad Insurance and Saipa operations teams. Optimized complex forms, dashboards, and reporting flows.",
   },
   {
      name: "GOTIMATE",
      period: "Parallel work",
      type: "Part Time | Remote",
      tech: "NEXTJS, RTK",
      description: "Conducted blockchain network market research to inform strategic development decisions.",
   },
   {
      name: "LOANINGO",
      period: "Parallel work",
      type: "Part Time | Remote",
      tech: "NEXTJS, RTK",
      description: "Built frontend for a crypto lending platform, improving user experience and loan management flows.",
   },
   {
      name: "VIOLA",
      period: "2019 – 2021",
      type: "Full Time | On Site",
      tech: "NEXTJS, RTK",
      description: "Enhanced fintech platform for global payments and virtual cards, optimizing transaction workflows and UX.",
   },
   {
      name: "NAGILA",
      period: "2018 – 2019",
      type: "Full Time | On Site",
      tech: "REACT, EXPRESS, MONGODB",
      description: "Delivered a full-featured CRM with smooth UI and backend integration for customer management.",
   },
];

const skills = {
   core: [
      "React, Vite, NextJS (TypeScript, PWA)",
      "State management (Zustand, Redux Toolkit, RTK Query)",
      "Forms (react-hook-form, Formik)",
      "API handling (React Query, RTK Query, GraphQL)",
      "Tailwind CSS, RadixUI (Shadcn), MUI",
      "WebGL (Three.js)",
      "Animations (GSAP, Framer Motion)",
      "Design tools: Figma, Zeplin, Adobe XD",
   ],
   libraries: [
      "State management (Zustand, Redux Toolkit, RTK Query)",
      "Forms (react-hook-form, Formik)",
      "Tanstack (Query, Table)",
      "UI Libraries (RadixUI/Shadcn, MUI)",
      "ESLint",
   ],
};

const profile = {
   title: "Profile",
   description: "Senior Frontend Developer specializing in polished UX, emotion-driven interfaces, and scalable architecture. Expert in building CRM, CMS, ERP, SaaS back-office apps, and PWAs with real-time features, push notifications, and robust state management. Passionate about delivering seamless user experiences and optimized frontend pipelines.",
   teamProcess: "Front-end lead on admin panels and SaaS back-office apps. Experienced in Agile/Scrum: sprint planning, story point estimation, daily stand-ups, knowledge sharing. Work management tools: Jira, Confluence, Notion, Monday, Trello, Slack, Teams, n8n.",
};

const contactInfo = {
   phone: "09197289072",
   email: "alirezakarbalaei.com",
   github: "GitHub",
};

const socials = [
   {
      name: "GitHub",
      icon: "/images/github.png",
      url: "https://github.com/alirezakarbalaei",
   },
   {
      name: "Linkdin",
      icon: "/images/linkdin.png",
      url: "https://www.linkedin.com/in/alireza-karbalaei-2a1975216",
   },
];

export {
   navLinks,
   experiences,
   skills,
   profile,
   contactInfo,
   socials,
};
