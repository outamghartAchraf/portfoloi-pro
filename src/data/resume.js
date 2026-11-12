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
  { icon: faGraduationCap, title: "Technicien Spécialisé Dev Digital", org: "ISTA", date: "2023 - 2025", desc: "Formation full-stack orientée projets.", tags: ["HTML/CSS", "JS", "React", "Laravel", "MySQL", "Scrum"] },
  { icon: faBookOpen, title: "Baccalauréat Sciences", org: "Lycée Al Khansaa", date: "2022 - 2023", desc: "Base solide en logique et mathématiques.", tags: ["Mention Bien"] },
];

export const EXPERIENCE = [
  { icon: faRocket, title: "Développeur Full-Stack Freelance", org: "Indépendant", date: "2024 - Présent", desc: "Conception et livraison de solutions web modernes.", tags: ["React", "Laravel", "Tailwind"] },
  { icon: faTrophy, title: "Projet ArenaSync", org: "Projet académique", date: "2024 - 2025", desc: "Application de gestion de tournois sportifs.", tags: ["React", "Tailwind", "Laravel"] },
];

export const CERTIFICATIONS = [
  { icon: faGlobe, title: "Responsive Web Design", org: "freeCodeCamp", date: "Juin 2023", status: "done" },
  { icon: faBolt, title: "JS Algorithms & Data Structures", org: "freeCodeCamp", date: "Sept 2023", status: "done" },
  { icon: faReact, title: "React - The Complete Guide", org: "Udemy", date: "Jan 2024", status: "done" },
  { icon: faLaravel, title: "Laravel - Build Web Apps", org: "Udemy", date: "Mars 2024", status: "done" },
  { icon: faPalette, title: "UI/UX Design Fundamentals", org: "Coursera", date: "2025", status: "progress" },
  { icon: faGithub, title: "Git & GitHub Complete Guide", org: "Udemy", date: "Oct 2023", status: "done" },
];