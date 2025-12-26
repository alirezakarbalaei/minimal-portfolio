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
       name: "ADM Logistics Group",
       period: "2023 - Dec 2025",
       type: "Full TimeOn Site",
       tech: "NEXTJS, TYPESCRIPT, ZUSTAND",
       description: "Front-End Developer on a logistics ERP (TMS & back-office), building data-heavy dashboards and operational workflows. Implemented PWAs with push notifications, real-time updates, and live fleet maps using OpenStreetMap + Leaflet. Contributed to a robust 3-stage delivery pipeline with disciplined Git flow and release practices.",
    },
    {
       name: "Badbadak Haft Aseman ( Landrocker - LRT Token )",
       period: "2022 – 2023",
       type: "Full Time - On Site",
       tech: "NEXTJS, TYPESCRIPT, ZUSTAND, META MASK",
       description: "Created a B2C blockchain game with a large team of designers, developers, and tech specialists, successfully launching the game on Steam and the token on Binance.",
    }, 
    {
       name: "Parax Co",
       period: "2021 – 2022",
       type: "Full Time - On Site",
       tech: "NEXTJS, TYPESCRIPT, RTK",
       description: "Developed admin panels and CMSs for operations teams at Sarmad Insurance and Saipa, contributing as a front-end developer on the Bimeh Sarmad and Saipa projects.",
    },
    {
       name: "GOTIMATE",
       period: "Parallel work ",
       type: "Part Time - Remote",
       tech: "NEXTJS, RTK",
       description: "Market research based on blockchain networks.",
    },
    {
       name: "LOANINGO",
       period: "Parallel work",
       type: "Part Time - Remote",
       tech: "NEXTJS, RTK",
       description: "A cutting-edge crypto lending platform committed to transforming the traditional lending industry.",
    },
    {
       name: "VIOLA",
       period: "2019 – 2020",
       type: "Full Time - On Site",
       tech: "NEXTJS, RTK",
       description: "Built frontend features for a fintech platform offering global payments and virtual cards, improving user flow and transaction experience.",
    },
    {
       name: "NAGILA",
       period: "2018 – 2019",
       type: "Full Time - On Site",
       tech: "REACT, EXPRESS, MONGODB",
       description: "Led MERN-stack CRM development, delivering smooth UI, solid functionality, and seamless backend integration for better customer management.",
    },
   ];
   
   const skills = {
      core: [
         "VCS ( GIT )",
         "MERN ( MongoDB, Express, React, NODEJS )",
         "Typescript",
         "DevOps ( Nginx, Kubernetes, Docker )",
         "WebGl ( ThreeJs )",
         "3d ( Blender, ThreeJs )",
         "Figma",
         "React Native"
      ],
      libraries: [
         "State managements ( Zustand, Redux Toolkit, RTK Query )",
         "Forms ( react-hook-form, formic )",
         "Tanstack ( Query, Table )",
         "RadixUI ( Shadcn ), MUI",
         "ESlint",
      ],
   };
   
   const profile = {
      title: "Profile",
      description: "Polished UX, first-impression interactions, emotion-driven design. Strong fetch architecture, smooth CRUD flows, optimistic updates, caching, and state orchestration.",
      teamProcess: "Front-end lead on admin panels and SaaS back-office apps. Experienced in Agile/Scrum: sprint planning, story point estimation, daily stand-ups, knowledge sharing. Tools: Jira, Confluence, n8n.",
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