// ============================================
//   CONTENT DATA — P.K. Prrashanth Portfolio
// ============================================

export const personal = {
  name: "P.K. PRRASHANTH",
  initials: "PKP",
  tagline: "Building worlds with pixels and code.",
  roles: ["GAME DESIGNER", "FRONTEND DEVELOPER"],
  location: "CHENNAI, IN",
  availability: "OPEN FOR WORK",
  email: "pkprrashanth@gmail.com",
  phone: "+91 9514300687",
  github: "https://github.com/Prrashanthpkp",
  linkedin: "https://www.linkedin.com/in/prrashanth-p-k-815ba8357/",
  githubHandle: "github.com/Prrashanthpkp",
  linkedinHandle: "linkedin.com/in/prrashanth-p-k",
};

export const tickerItems = [
  "FRONTEND DEVELOPER",
  "GAME DESIGNER",
  "CHENNAI / REMOTE",
  "UNREAL ENGINE · UNITY · REACT · BLENDER",
  "OPEN FOR PROJECTS",
  "B.TECH CSE — GAMING TECHNOLOGY",
  "AVAILABLE NOW",
];

export const about = {
  bio: [
    "I'm P.K. Prrashanth — a Frontend Developer and Game Designer operating at the intersection of interactive design and game systems.",
    "With a strong foundation in HTML, CSS, Bootstrap, JavaScript, and React, I craft responsive, functional, and visually sharp web experiences. Alongside web development, I build immersive gaming environments using Unreal Engine and Blender.",
    "I pursued B.Tech in Computer Science & Engineering with specialization in Gaming Technology at SRM Institute of Science and Technology, Ramapuram. Beyond coding, I explore new technologies, collaborate with teams, and ship things that matter.",
  ],
  status: "FREELANCE / OPEN TO WORK",
  location: "CHENNAI, IN",
  experience: "3+ YEARS",
  education: "B.TECH CSE — GAMING TECH",
};

export const skills = [
  {
    category: "FRONTEND",
    items: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS", "Bootstrap", "GSAP"],
  },
  {
    category: "BACKEND",
    items: ["Java", "Spring Boot", "RESTful API"],
  },
  {
    category: "DATABASE",
    items: ["MySQL", "SQL"],
  },
  {
    category: "LANGUAGES",
    items: ["Java", "C++", "C#"],
  },
  {
    category: "GAME DEV",
    items: ["Unreal Engine", "Unity", "Blueprint Scripting", "Level Design"],
  },
  {
    category: "3D / VISUAL",
    items: ["Blender", "Asset Creation", "Environment Modeling"],
  },
  {
    category: "TOOLS",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const experience = [
  {
    role: "Frontend Intern",
    company: "Codeships",
    period: "Nov 2025 – Feb 2026",
    duration: "4 Months",
    points: [
      "Built and enhanced responsive UI components using HTML, CSS, JavaScript, and React.",
      "Developed reusable frontend components and improved overall website performance.",
      "Collaborated with team members using Git and GitHub for version control.",
      "Assisted in debugging UI issues and implementing design improvements.",
    ],
  },
];

export const gameProjects = [
  {
    id: "001",
    slug: "srm-vr",
    type: "VR / ARCHITECTURAL",
    title: "SRM VR CAMPUS",
    subtitle: "Immersive VR Campus Walkthrough",
    description:
      "A highly realistic VR walkthrough of SRM Ramapuram campus. Built with a team of three — my role focused on 3D asset creation in Blender and scene construction in Unreal Engine. Features interactive elements, real-time lighting, and optimized assets for smooth VR performance.",
    tags: ["UNREAL ENGINE", "BLENDER", "VR", "TEAM PROJECT"],
    images: [
      "/images/srm-vr/vr-1.png",
      "/images/srm-vr/vr-2.png",
      "/images/srm-vr/vr-3.png",
      "/images/srm-vr/vr-4.png",
      "/images/srm-vr/vr-5.png",
    ],
  },
  {
    id: "002",
    slug: "dot",
    type: "ACTION / FPS",
    title: "DEATH OVER TIME",
    subtitle: "D.O.T — Intense Action FPS",
    description:
      "An intense action-packed FPS developed in Unreal Engine using C++ and Blueprints. Players eliminate NPCs within time limits across complex environments. I handled full development scope — programming mechanics, gameplay systems, level design, and overall player experience.",
    tags: ["UNREAL ENGINE", "C++", "BLUEPRINTS", "SOLO"],
    images: [
      "/images/dot/dot-1.png",
      "/images/dot/dot-2.png",
      "/images/dot/dot-3.png",
    ],
  },
  {
    id: "003",
    slug: "eternal-web",
    type: "PUZZLE / MAZE",
    title: "ETERNAL WEB",
    subtitle: "Maze-Based Puzzle Game",
    description:
      "A solo-developed maze game in Unreal Engine. Players navigate three distinct themed levels under countdown pressure. Built entirely with Blueprints — custom physics, responsive controls, and dynamic lighting bring each level to life.",
    tags: ["UNREAL ENGINE", "BLUEPRINTS", "SOLO", "PUZZLE"],
    images: [
      "/images/eternal-web/web-1.png",
      "/images/eternal-web/web-2.png",
      "/images/eternal-web/web-3.png",
    ],
  },
];

export const blenderImages = [
  { id: "b1", src: "/images/blender/booth.png", label: "PHONE BOOTH" },
  { id: "b2", src: "/images/blender/bot.png", label: "ROBOT" },
  { id: "b3", src: "/images/blender/cafe.png", label: "CAFE SCENE" },
  { id: "b4", src: "/images/blender/donut.png", label: "DONUT" },
  { id: "b5", src: "/images/blender/garden.png", label: "GARDEN" },
  { id: "b6", src: "/images/blender/pumpkin.png", label: "PUMPKIN" },
];

export const frontendProjects = [
  {
    id: "f01",
    title: "SPYLT CLONE",
    type: "AWWWARDS CLONE",
    description:
      "Pixel-perfect clone of the Awwwards-winning Spylt website. Recreated advanced scroll animations, layout precision, and visual interactions using vanilla JS and CSS.",
    tags: ["HTML", "CSS", "JAVASCRIPT", "ANIMATION"],
    image: "/images/frontend/spylt.png",
    link: "https://spyltclonee.netlify.app/",
  },
  {
    id: "f02",
    title: "PORTFOLIO — ABHISHEK",
    type: "CLIENT WORK",
    description:
      "Custom portfolio website built for client Abhishek. Clean, minimal layout with smooth transitions and responsive design.",
    tags: ["REACT", "CSS", "RESPONSIVE"],
    image: "/images/frontend/abhi.png",
    link: "https://s-abhishek.netlify.app/",
  },
  {
    id: "f03",
    title: "PORTFOLIO — KARTHIK",
    type: "CLIENT WORK",
    description:
      "Portfolio site for client Karthik. Focused on presenting work clearly with strong typographic hierarchy and fast load times.",
    tags: ["REACT", "CSS", "RESPONSIVE"],
    image: "/images/frontend/karthik.png",
    link: "https://karthikportfoliooo.netlify.app/",
  },
  {
    id: "f04",
    title: "PORTFOLIO — GAUTHAM",
    type: "CLIENT WORK",
    description:
      "Personal portfolio for client Gautham. Structured layout with project showcasing, smooth scroll, and mobile-first approach.",
    tags: ["REACT", "CSS", "RESPONSIVE"],
    image: "/images/frontend/gautham.png",
    link: "https://gautham-devfolio.netlify.app/",
  },
  {
    id: "f05",
    title: "FITTO GROCERY APP",
    type: "FULLSTACK",
    description:
      "Full-stack grocery delivery application. Features product listing, cart management, user auth, and order flow. Built with React frontend and Spring Boot backend.",
    tags: ["REACT", "JAVA", "SPRING BOOT", "MYSQL"],
    image: "/images/frontend/Fitto.png",
    link: "https://github.com/Prrashanthpkp/fitto-grocery",
  },
];

export const achievements = [
  {
    id: "01",
    date: "FEB 2025",
    title: "SARAM PROJECT EXPO WINNER",
    description: "Won first place at SARAM Project Expo — awarded a cash prize of ₹50,000.",
  },
  {
    id: "02",
    date: "APR 2025",
    title: "3RD PRIZE — GAME FORGE",
    description:
      "3rd Prize at Game Forge 36hr Game Jam, REVA University Bangalore. Designed and shipped a complete game in 36 hours. -awarded a cash prize of ₹15,000",
  },
  {
    id: "03",
    date: "JAN 2025",
    title: "1ST PLACE — 6HR GAME JAM",
    description:
      "1st Place at the 6-Hour Game Jam, SRM IST RMP. Conceived, built, and shipped a game from zero in 6 hours.",
  },
];
