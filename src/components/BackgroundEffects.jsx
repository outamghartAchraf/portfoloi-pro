const ORBS = [
  { color: "#3B82F6", cls: "w-[600px] h-[600px] top-[-200px] left-[-100px]", anim: "drift1 12s ease-in-out infinite" },
  { color: "#06B6D4", cls: "w-[500px] h-[500px] top-[30%] right-[-150px]", anim: "drift2 15s ease-in-out infinite" },
  { color: "#34D399", cls: "w-[400px] h-[400px] bottom-[10%] left-[10%]", anim: "drift3 18s ease-in-out infinite" },
];

function BackgroundEffects() {
  return (
    <>
      {ORBS.map((o) => (
        <div key={o.color} className={`motion-reduce:!animate-none fixed rounded-full pointer-events-none z-0 blur-[80px] opacity-20 ${o.cls}`} style={{ background: `radial-gradient(circle,${o.color},transparent 70%)`, animation: o.anim }} />
      ))}
      <div className="fixed inset-0 z-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,.04) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
    </>
  );
}

export default BackgroundEffects;
