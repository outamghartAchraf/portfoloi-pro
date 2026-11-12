import {
  faHouse,
  faUser,
  faCode,
  faFolder,
  faFileLines,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

export const NAV_ITEMS = [
  { path: "/", tip: "Home", icon: faHouse },
  { path: "/about", tip: "About", icon: faUser },
  { path: "/skills", tip: "Skills", icon: faCode },
  { path: "/projects", tip: "Projects", icon: faFolder },
  { path: "/resume", tip: "Resume", icon: faFileLines },
  { path: "/contact", tip: "Contact", icon: faEnvelope },
];