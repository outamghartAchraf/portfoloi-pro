import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function NavItem({ path, tip, icon }) {
  return <NavLink to={path} end={path === "/"} title={tip} className="w-11 h-11 rounded-xl border border-transparent text-slate-500 hover:bg-white/10 flex items-center justify-center"><FontAwesomeIcon icon={icon} className="w-[18px] h-[18px]" /></NavLink>;
}

export default NavItem;
