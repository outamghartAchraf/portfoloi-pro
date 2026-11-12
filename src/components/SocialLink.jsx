import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function SocialLink({ href, icon, title, isButton = false, onClick }) {
  if (isButton) return <button title={title} onClick={onClick} className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-slate-500 hover:text-blue-400 hover:bg-white/10 transition-all"><FontAwesomeIcon icon={icon} className="w-4 h-4" /></button>;
  return <a href={href} target="_blank" rel="noreferrer" title={title} className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-slate-500 hover:text-blue-400 hover:bg-white/10 transition-all"><FontAwesomeIcon icon={icon} className="w-4 h-4" /></a>;
}

export default SocialLink;
