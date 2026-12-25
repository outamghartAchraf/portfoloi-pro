import {
  faGraduationCap, faBookOpen, faRocket, faTrophy,
  faGlobe, faBolt, faPalette,
} from "@fortawesome/free-solid-svg-icons";

import { faReact, faLaravel, faGithub } from "@fortawesome/free-brands-svg-icons";

export const TABS = [
  { id: "edu", label: "Formation" },
  { id: "exp", label: "Expérience" },
  { id: "cert", label: "Certifications" },
];

export const EDUCATION = [
  { icon: faGraduationCap, title: "Formation en Développement Web Full Stack", org: "École Numérique Ahmed El Hansali, Béni Mellal", date: "2025 - 2026", desc: "Formation intensive en développement web full-stack orientée projets réels (Laravel, React, MySQL, architecture MVC).", tags: ["Laravel", "React", "MySQL", "MVC"] },
  { icon: faGraduationCap, title: "Diplôme de Technicien Spécialisé en Développement Digital (Option Full Stack)", org: "ISTA NTIC, Béni Mellal", date: "2021 - 2023", desc: "Formation full-stack orientée projets et génie logiciel.", tags: ["HTML/CSS", "JavaScript", "React", "Laravel", "MySQL", "Scrum"] },
  { icon: faBookOpen, title: "1ère année universitaire, Sciences Mathématiques et Informatique", org: "FP Béni Mellal, USMS", date: "2019 - 2020", desc: "Base solide en algorithmique, logique et mathématiques appliquées.", tags: ["Algorithmique", "Logique", "Mathématiques"] },
];

export const EXPERIENCE = [
  { icon: faRocket, title: "Développeur Full-Stack Freelance", org: "Indépendant", date: "2024 - Présent", desc: "Conception et livraison de solutions web modernes.", tags: ["React", "Laravel", "Tailwind"] },
  { icon: faTrophy, title: "Développeur Web Front-End (Stage)", org: "Training Edge Consulting, Béni Mellal", date: "Mars 2023 - Mai 2023", desc: "Développement et amélioration de l'interface utilisateur d'un site web d'entreprise avec React.js, intégration de composants UI réutilisables et livraison d'un portfolio responsive.", tags: ["React.js", "UI Components", "Responsive"] },
];

export const CERTIFICATIONS = [
  { icon: faGlobe, title: "Responsive Web Design", org: "freeCodeCamp", date: "Juin 2023", status: "done" },
 
];