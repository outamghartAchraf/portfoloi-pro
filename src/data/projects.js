
import viator from "../assets/images/viator.webp";
import appso from "../assets/images/appso.webp";
import intelege from "../assets/images/intelege.webp";
import flowstate from "../assets/images/flowstate.webp";
import asyncc from "../assets/images/asyncc.webp";
import food from "../assets/images/food.webp";
import jeux from "../assets/images/jeux.webp";
import clicmd from "../assets/images/clicmd.webp";
import event from "../assets/images/event.webp";
import linkup from "../assets/images/linkup.webp";


export const PROJECTS = [
  {
    categories: ["fullstack", "backend"],
    key: "linkup",
    name: "LinkUp",
    slug: "linkup",
    architecture: [["blade-ui", "laravel-monolith", "mysql-tidb"]],
    tags: ["Laravel 12", "PHP", "MySQL", "Blade", "Tailwind CSS"],
    gradient: "from-sky-600 to-blue-500",
    emoji: "💼",
    image:  linkup,
    github: "https://github.com/outamghartAchraf/Linkup-L-cosyst-me-des-R-seaux-Professionnels-Linkedin-clone-.git",
    demo: "https://linkup-outamghartachraf.wasmer.app/",
  },

  {
    categories: ["fullstack", "backend"],
    key: "bde_events",
    name: "BDE Events",
    slug: "bde-events",
    architecture: [
      ["student-dashboard", "laravel-event-platform", "mysql-tidb"],
      ["admin-dashboard", "laravel-event-platform", "mysql-tidb"],
      ["laravel-event-platform", "laravel-image-storage"],
    ],
    tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS",  ],
    gradient: "from-blue-600 to-cyan-500",
    emoji: "🎟️",
    image: event,
    github: "https://github.com/outamghartAchraf/BDE-Events-La-Billetterie-du-Campus-ENAA.git",
    demo: "https://bde-events.wasmer.app/",
  },


  {
    categories: ["backend", "oop"],  
    key: "libcore",
    name: "LibCore",
    slug: "libcore",
    architecture: [["librarian-cli", "php-oop-services"], ["member-cli", "php-oop-services"]],
    tags: ["PHP 8", "OOP / POO", "UML", "Architecture Logicielle", "CLI"],
    gradient: "from-violet-600 to-indigo-500",
    emoji: "📚",
    image:  clicmd,
    github: "https://github.com/outamghartAchraf/LibCore-Gestion-de-Biblioth-que.git",  
    demo: "https://libcore-demo-git-main-outamghartachrafs-projects.vercel.app/",  
  },

  {
    categories: ["web", "frontend"],
    key: "gamevault",
    name: "GameVault",
    slug: "gamevault",
    architecture: [["browser-storefront", "javascript-cart", "local-storage"]],
    tags: ["JavaScript ES6", "HTML5", "Tailwind CSS", "LocalStorage", "E-Commerce UI"],
    gradient: "from-purple-600 to-pink-500",
    emoji: "🎮",
    image: jeux,
    github: "https://github.com/outamghartAchraf/GameVault-Boutique-de-Jeux-Vid-o.git", 
    demo: "https://outamghartachraf.github.io/GameVault-Boutique-de-Jeux-Vid-o/", 
  },

  {
    categories: ["web", "frontend"],
    key: "nutriflow",
    name: "NutriFlow",
    slug: "nutriflow",
    architecture: [["browser-nutrition", "recipe-api"], ["browser-nutrition", "local-storage"]],
    tags: ["JS", "REST API", "Async/Await", "SASS / SCSS", "LocalStorage"],
    gradient: "from-green-500 to-emerald-400",
    emoji: "🥗",
    image: food,
    github: "https://github.com/outamghartAchraf/NutriFlow-Votre-Coach-Nutrition-Wellness.git",  
    demo: "https://outamghartachraf.github.io/NutriFlow-Votre-Coach-Nutrition-Wellness/",  
  },

  {
    categories: ["web", "frontend"],
    key: "arenasync",
    name: "ArenaSync",
    slug: "arenasync",
    architecture: [["browser-interface", "react-components"]],
    tags: ["ReactJS", "Vite", "Tailwind CSS", "Component Architecture", "JS"],
    gradient: "from-blue-500 to-cyan-400",
    emoji: "🏆",
    image:  asyncc,
    github: "https://github.com/outamghartAchraf/ArenaSync-Gestionnaire-de-Tournois-Sportifs.git",   
    demo: "https://arena-sync-gestionnaire-de-tournois.vercel.app/",  
  },

  {
    categories: ["web", "frontend"],
    key: "flowstate",
    name: "FlowState",
    slug: "flowstate",
    architecture: [["browser-dashboard", "es-modules", "local-storage"]],
    tags: ["JavaScript ES6", "ES Modules", "HTML5", "CSS3", "LocalStorage", "Regex"],
    gradient: "from-sky-500 to-indigo-500",
    emoji: "⏱️",
    image: flowstate,
    github: "https://github.com/outamghartAchraf/FlowState-Dashboard-Project.git",  
    demo: "https://outamghartachraf.github.io/FlowState-Dashboard-Project/",  
  },

  {
    categories: ["web", "frontend"],
    key: "antisaturator",
    name: "Anti-Saturator",
    slug: "anti-saturator",
    architecture: [["browser-interface", "weighted-scoring"], ["browser-interface", "local-storage"]],
    tags: ["JS", "SASS / SCSS", "LocalStorage", "Regex", "Algorithmique"],
    gradient: "from-amber-500 to-orange-500",
    emoji: "⚡",
    image: intelege,
    github: "https://github.com/outamghartAchraf/Anti-Saturator-Le-Dispatcher-Intelligent.git",  
    demo: "https://outamghartachraf.github.io/Anti-Saturator-Le-Dispatcher-Intelligent/",  
  },

  {
    categories: ["web", "frontend", "mobile"],
    key: "travel_stories",
    name: "Travel Stories",
    slug: "travel-stories",
    tags: ["HTML5", "Tailwind CSS", "Mobile-First", "Figma", ],
    gradient: "from-indigo-500 to-purple-500",
    emoji: "🧭",
    image: appso, 
    github: "https://github.com/outamghartAchraf/travel-blog-app.git",
    demo: "https://outamghartachraf.github.io/travel-blog-app/pages/home.html",  
  },

 

{
    categories: ["web", "frontend"],
    key: "viator",
    name: "Viator",
    slug: "viator",
    tags: ["HTML5", "CSS3", "Figma", "UI/UX"],
    gradient: "from-emerald-500 to-teal-400",
    emoji: "🌍",
    image:  viator,  
    github: "https://github.com/outamghartAchraf/Viator-Site-web-d-activit-s-touristiques-Partie-2-.git",
    demo: "https://viator-tourisme.vercel.app/",  
  },
 
   
];

export const PROJECT_FILTERS = ["all", "web", "fullstack", "frontend", "mobile"];

const TECHNOLOGY_CATEGORIES = {
  "Laravel 12": "backend",
  Laravel: "backend",
  PHP: "backend",
  "PHP 8": "backend",
  "OOP / POO": "backend",
  MySQL: "database",
  LocalStorage: "storage",
  Blade: "frontend",
  "Tailwind CSS": "frontend",
  ReactJS: "frontend",
  "JavaScript ES6": "frontend",
  JavaScript: "frontend",
  JS: "frontend",
  HTML5: "frontend",
  CSS3: "frontend",
  "SASS / SCSS": "frontend",
  "E-Commerce UI": "frontend",
  "Mobile-First": "frontend",
  "UI/UX": "frontend",
};

const TECHNOLOGY_CATEGORY_ORDER = ["frontend", "backend", "database", "storage", "tools", "deployment"];

export function getProjectTechnologyGroups(project) {
  const grouped = {};

  for (const technology of project.tags) {
    const category = TECHNOLOGY_CATEGORIES[technology] || "tools";
    (grouped[category] ||= []).push(technology);
  }

  if (project.demo) {
    const hostname = new URL(project.demo).hostname;
    const deployment = hostname.endsWith(".github.io")
      ? "GitHub Pages"
      : hostname.endsWith(".vercel.app")
        ? "Vercel"
        : hostname.endsWith(".wasmer.app")
          ? "Wasmer"
          : null;

    if (deployment) grouped.deployment = [deployment];
  }

  return TECHNOLOGY_CATEGORY_ORDER
    .filter((category) => grouped[category]?.length)
    .map((category) => ({ category, technologies: grouped[category] }));
}