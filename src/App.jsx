import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Play, ChevronRight, Target, TrendingUp, Brain, Film, BarChart3,
  Check, ChevronDown, ArrowRight, Star, Menu, X,
  Activity, Eye, Cpu,
} from "lucide-react";

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap";
document.head.appendChild(fontLink);

const C = {
  purple: "#8473B9",
  purpleLight: "#A393D3",
  purpleDim: "rgba(132,115,185,0.15)",
  navy: "#1C2E38",
  navyDeep: "#111D24",
  gray: "#ECECED",
  grayMid: "#9BA3A8",
  grayDark: "#4A5560",
};

const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${C.navyDeep}; color: ${C.gray}; font-family: 'DM Sans', sans-serif; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${C.navyDeep}; }
  ::-webkit-scrollbar-thumb { background: ${C.purple}; border-radius: 2px; }
  html { scroll-behavior: smooth; }
  .syne { font-family: 'Syne', sans-serif; }
  .noise-bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    opacity: 0.5;
    z-index: 0;
  }
  @keyframes pulse-slow { 0%,100%{opacity:.4;transform:scale(1)} 50%{opacity:.7;transform:scale(1.05)} }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
  @keyframes glow-pulse { 0%,100%{box-shadow:0 0 20px rgba(132,115,185,0.3)} 50%{box-shadow:0 0 40px rgba(132,115,185,0.6)} }
  .float-anim { animation: float 6s ease-in-out infinite; }
  .float-anim-2 { animation: float 8s ease-in-out infinite 1s; }
`;

const StyleTag = () => <style>{styles}</style>;

const Reveal = ({ children, delay = 0, y = 30, className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Início", href: "#home" },
    { label: "Funcionalidades", href: "#features" },
    { label: "Times", href: "#teams" },
    { label: "Preços", href: "#pricing" },
    { label: "Contato", href: "#contact" },
  ];

  return (
    <motion.nav initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(17,29,36,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid rgba(132,115,185,0.12)` : "none",
        transition: "all 0.4s ease",
        padding: "0 5%",
      }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: `linear-gradient(135deg, ${C.purple}, ${C.purpleLight})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Activity size={18} color="white" strokeWidth={2.5} />
          </div>
          <span className="syne" style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.3px", color: C.gray }}>
            SkillCam<span style={{ color: C.purple }}> AI</span>
          </span>
        </div>

        <div style={{ display: "flex", gap: 36, alignItems: "center" }} className="desktop-nav">
          {links.map(l => (
            <a key={l.label} href={l.href}
              style={{ color: C.grayMid, fontSize: 14, fontWeight: 400, textDecoration: "none", transition: "color .2s", letterSpacing: "0.01em" }}
              onMouseEnter={e => e.target.style.color = C.gray}
              onMouseLeave={e => e.target.style.color = C.grayMid}>
              {l.label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ background: `linear-gradient(135deg, ${C.purple}, #6B5FA0)`, color: "white", border: "none", borderRadius: 8, padding: "9px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "DM Sans, sans-serif", boxShadow: `0 4px 20px rgba(132,115,185,0.35)`, letterSpacing: "0.02em" }}>
            Começar Agora
          </motion.button>
          <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: C.gray, cursor: "pointer", display: "none" }} className="mobile-menu-btn">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            style={{ background: "rgba(17,29,36,0.97)", borderTop: `1px solid rgba(132,115,185,0.15)`, padding: "20px 5%" }}>
            {links.map(l => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}
                style={{ display: "block", color: C.grayMid, padding: "12px 0", fontSize: 15, textDecoration: "none", borderBottom: `1px solid rgba(255,255,255,0.05)` }}>
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
};

// ─── HERO ─────────────────────────────────────────────────────────────────────
const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, -80]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const stats = [
    { val: "94%", label: "Taxa de precisão" },
    { val: "2,3s", label: "Tempo de análise" },
    { val: "180+", label: "Times profissionais" },
  ];

  return (
    <section id="home" className="noise-bg" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
      background: `radial-gradient(ellipse 80% 60% at 60% 40%, rgba(132,115,185,0.12) 0%, transparent 70%), ${C.navyDeep}`,
    }}>
      <div style={{ position: "absolute", top: "15%", right: "8%", width: 480, height: 480, borderRadius: "50%", background: `radial-gradient(circle, rgba(132,115,185,0.18) 0%, transparent 70%)`, filter: "blur(40px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 280, height: 280, borderRadius: "50%", background: `radial-gradient(circle, rgba(28,46,56,0.8) 0%, transparent 70%)`, filter: "blur(30px)", pointerEvents: "none" }} />

      <motion.div style={{ y: y1, opacity, width: "100%", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "120px 5% 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>

          <div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(132,115,185,0.1)", border: `1px solid rgba(132,115,185,0.3)`, borderRadius: 100, padding: "6px 14px 6px 8px", marginBottom: 28 }}>
                <div style={{ background: C.purple, borderRadius: "50%", width: 6, height: 6 }} />
                <span style={{ fontSize: 12, color: C.purpleLight, fontWeight: 500, letterSpacing: "0.04em" }}>BETA ABERTO AGORA</span>
              </div>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="syne"
              style={{ fontSize: "clamp(42px, 5vw, 68px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-2px", color: C.gray, marginBottom: 24 }}>
              O desempenho<br />
              do seu atleta,<br />
              <span style={{ color: C.purple }}>decifrado pela IA.</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }}
              style={{ fontSize: 17, color: C.grayMid, lineHeight: 1.7, maxWidth: 430, marginBottom: 40, fontWeight: 300 }}>
              A SkillCam transforma filmagens de partidas em inteligência tática — mapas de calor em tempo real, planos de treino personalizados e insights de treinamento gerados por IA.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
              style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 56 }}>
              <motion.button whileHover={{ scale: 1.03, boxShadow: `0 8px 30px rgba(132,115,185,0.5)` }} whileTap={{ scale: 0.97 }}
                style={{ background: `linear-gradient(135deg, ${C.purple} 0%, #6B5FA0 100%)`, color: "white", border: "none", borderRadius: 10, padding: "14px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "DM Sans, sans-serif", boxShadow: `0 4px 24px rgba(132,115,185,0.4)` }}>
                Teste Grátis <ArrowRight size={16} />
              </motion.button>
              <motion.button whileHover={{ background: "rgba(255,255,255,0.07)" }} whileTap={{ scale: 0.97 }}
                style={{ background: "rgba(255,255,255,0.04)", color: C.gray, border: `1px solid rgba(255,255,255,0.12)`, borderRadius: 10, padding: "14px 24px", fontSize: 15, fontWeight: 400, cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontFamily: "DM Sans, sans-serif" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.purpleDim, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Play size={12} color={C.purple} fill={C.purple} />
                </div>
                Ver Demo
              </motion.button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
              style={{ display: "flex", gap: 36, borderTop: `1px solid rgba(255,255,255,0.07)`, paddingTop: 28 }}>
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="syne" style={{ fontSize: 26, fontWeight: 700, color: C.gray, letterSpacing: "-0.5px" }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: C.grayMid, marginTop: 3 }}>{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mockup */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "relative", display: "flex", justifyContent: "center" }}>

            <div className="float-anim" style={{ width: "100%", maxWidth: 500, background: "rgba(28,46,56,0.7)", border: `1px solid rgba(132,115,185,0.2)`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)", boxShadow: `0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(132,115,185,0.1)` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: C.grayMid, letterSpacing: "0.08em", textTransform: "uppercase" }}>Sessão ao Vivo</div>
                  <div className="syne" style={{ fontSize: 15, fontWeight: 700, color: C.gray }}>Marcus Silva — Atacante</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(0,200,100,0.12)", border: "1px solid rgba(0,200,100,0.25)", borderRadius: 100, padding: "4px 10px" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", animation: "pulse-slow 2s infinite" }} />
                  <span style={{ fontSize: 11, color: "#22c55e", fontWeight: 500 }}>ANALISANDO</span>
                </div>
              </div>

              <div style={{ position: "relative", height: 200, borderRadius: 12, overflow: "hidden", background: `linear-gradient(160deg, #162028 0%, #1a2f3a 100%)`, border: "1px solid rgba(255,255,255,0.06)", marginBottom: 16 }}>
                <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} viewBox="0 0 460 200" preserveAspectRatio="none">
                  <rect x="30" y="15" width="400" height="170" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" rx="4" />
                  <line x1="230" y1="15" x2="230" y2="185" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                  <circle cx="230" cy="100" r="38" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                  <rect x="30" y="65" width="55" height="70" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                  <rect x="375" y="65" width="55" height="70" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                </svg>
                {[[70,55,"rgba(132,115,185,0.6)",50],[150,90,"rgba(132,115,185,0.4)",70],[260,120,"rgba(163,147,211,0.5)",55],[340,75,"rgba(132,115,185,0.35)",60],[400,110,"rgba(107,95,160,0.5)",45]].map(([cx,cy,color,r],i) => (
                  <div key={i} style={{ position:"absolute", left:cx, top:cy, width:r*2, height:r*2, borderRadius:"50%", background:color, filter:"blur(20px)", transform:"translate(-50%,-50%)", pointerEvents:"none" }} />
                ))}
                <motion.div animate={{ x:[0,20,-10,15,0], y:[0,-15,10,-5,0] }} transition={{ duration:8, repeat:Infinity, ease:"easeInOut" }}
                  style={{ position:"absolute", left:150, top:90, width:10, height:10, borderRadius:"50%", background:C.purple, boxShadow:`0 0 12px ${C.purple}`, zIndex:2 }} />
                <div style={{ position:"absolute", bottom:8, left:10, fontSize:10, color:C.grayMid, letterSpacing:"0.05em" }}>MAPA DE CALOR · PRIMEIRO TEMPO</div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                {[
                  { label: "Vel. Sprint", val: "34,2", unit: "km/h", delta: "+2,1" },
                  { label: "Distância", val: "8,7", unit: "km", delta: "+0,4" },
                  { label: "Passes", val: "47", unit: "", delta: "91%" },
                  { label: "Pontuação", val: "87", unit: "/100", delta: "↑" },
                ].map((m,i) => (
                  <div key={i} style={{ background:"rgba(255,255,255,0.04)", borderRadius:10, padding:"10px 8px", border:"1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize:9, color:C.grayMid, textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:4 }}>{m.label}</div>
                    <div className="syne" style={{ fontSize:17, fontWeight:700, color:C.gray, lineHeight:1 }}>
                      {m.val}<span style={{ fontSize:10, fontWeight:400, color:C.grayMid }}>{m.unit}</span>
                    </div>
                    <div style={{ fontSize:10, color:"#22c55e", marginTop:3 }}>{m.delta}</div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div className="float-anim-2" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.9 }}
              style={{ position:"absolute", top:-20, right:-20, background:"rgba(28,46,56,0.85)", backdropFilter:"blur(16px)", border:`1px solid rgba(132,115,185,0.25)`, borderRadius:14, padding:"12px 16px", boxShadow:"0 20px 40px rgba(0,0,0,0.4)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:C.purpleDim, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Brain size={18} color={C.purple} />
                </div>
                <div>
                  <div style={{ fontSize:11, color:C.grayMid }}>IA Detectou</div>
                  <div style={{ fontSize:13, fontWeight:600, color:C.gray }}>Pressão alta identificada</div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.1 }}
              style={{ position:"absolute", bottom:10, left:-30, background:"rgba(28,46,56,0.85)", backdropFilter:"blur(16px)", border:`1px solid rgba(132,115,185,0.2)`, borderRadius:14, padding:"12px 16px", boxShadow:"0 20px 40px rgba(0,0,0,0.4)" }}>
              <div style={{ fontSize:11, color:C.grayMid, marginBottom:6 }}>Índice de Performance</div>
              <div style={{ display:"flex", gap:3 }}>
                {[85,92,78,95,88,91].map((v,i) => (
                  <div key={i} style={{ width:8, height:v/4, background:i===3?C.purple:"rgba(132,115,185,0.35)", borderRadius:3, alignSelf:"flex-end" }} />
                ))}
              </div>
              <div className="syne" style={{ fontSize:20, fontWeight:700, color:C.gray, marginTop:6 }}>
                91,4 <span style={{ fontSize:11, color:"#22c55e", fontWeight:400 }}>+3,2%</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
      <style>{`@media (max-width: 900px) { #home > div > div { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
};

// ─── COMO FUNCIONA ────────────────────────────────────────────────────────────
const HowItWorks = () => {
  const steps = [
    {
      num: "01", icon: <Film size={22} color={C.purple} />,
      title: "Grave seu Treino",
      desc: "Capture partidas, treinos ou sessões táticas com qualquer câmera. A SkillCam funciona com filmagens de estádio, celular ou qualquer equipamento existente.",
      detail: "Suporta 4K, 1080p, 60fps",
    },
    {
      num: "02", icon: <Cpu size={22} color={C.purple} />,
      title: "A IA Analisa o Desempenho",
      desc: "Nosso modelo de visão rastreia cada jogador, cada movimento, cada decisão — construindo um quadro biomecânico e tático completo em menos de 3 segundos.",
      detail: "190+ pontos de dados por atleta",
    },
    {
      num: "03", icon: <Target size={22} color={C.purple} />,
      title: "Receba Insights Táticos",
      desc: "Planos de treino personalizados, recomendações posicionais e briefs táticos para a partida — criados pela IA e validados por treinadores profissionais.",
      detail: "Pronto em menos de 5 minutos",
    },
  ];

  return (
    <section id="features" style={{ padding: "120px 5%", position: "relative", overflow: "hidden", background: `linear-gradient(180deg, ${C.navyDeep} 0%, ${C.navy} 100%)` }}>
      <div style={{ position:"absolute", left:"50%", top:"50%", transform:"translate(-50%,-50%)", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle, rgba(132,115,185,0.06) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Reveal>
          <div style={{ marginBottom: 80 }}>
            <div style={{ fontSize:11, color:C.purple, letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, marginBottom:16 }}>O PROCESSO</div>
            <h2 className="syne" style={{ fontSize:"clamp(32px, 4vw, 50px)", fontWeight:800, letterSpacing:"-1.5px", color:C.gray, maxWidth:500, lineHeight:1.1 }}>
              Da filmagem<br />ao insight.
            </h2>
          </div>
        </Reveal>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:2, position:"relative" }}>
          <div style={{ position:"absolute", top:52, left:"16.67%", right:"16.67%", height:1, background:`linear-gradient(90deg, transparent, ${C.purple}, transparent)`, opacity:0.3, zIndex:0 }} />
          {steps.map((s,i) => (
            <Reveal key={i} delay={i*0.15}>
              <motion.div whileHover={{ y:-4 }} transition={{ duration:0.3 }}
                style={{ padding:"36px 32px", border:`1px solid rgba(255,255,255,0.06)`, borderRadius:16, position:"relative",
                  background: i===1 ? `linear-gradient(135deg, rgba(132,115,185,0.12), rgba(28,46,56,0.6))` : "rgba(255,255,255,0.02)",
                  boxShadow: i===1 ? `0 0 0 1px rgba(132,115,185,0.2), 0 20px 40px rgba(0,0,0,0.3)` : "none" }}>
                {i===1 && <div style={{ position:"absolute", top:-1, left:"20%", right:"20%", height:2, background:`linear-gradient(90deg, transparent, ${C.purple}, transparent)`, borderRadius:2 }} />}
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28 }}>
                  <div style={{ width:48, height:48, borderRadius:12, background:C.purpleDim, display:"flex", alignItems:"center", justifyContent:"center", border:`1px solid rgba(132,115,185,0.2)` }}>
                    {s.icon}
                  </div>
                  <span className="syne" style={{ fontSize:52, fontWeight:800, color:"rgba(132,115,185,0.12)", lineHeight:1 }}>{s.num}</span>
                </div>
                <h3 className="syne" style={{ fontSize:20, fontWeight:700, color:C.gray, marginBottom:12, letterSpacing:"-0.3px" }}>{s.title}</h3>
                <p style={{ fontSize:14, color:C.grayMid, lineHeight:1.7, marginBottom:20 }}>{s.desc}</p>
                <div style={{ fontSize:11, color:C.purple, fontWeight:600, letterSpacing:"0.05em", textTransform:"uppercase", display:"flex", alignItems:"center", gap:6 }}>
                  <div style={{ width:16, height:1, background:C.purple }} /> {s.detail}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 768px) { #features > div > div:last-child { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
};

// ─── FUNCIONALIDADES ──────────────────────────────────────────────────────────
const Features = () => {
  const features = [
    { icon: <Eye size={20} color={C.purple} />, title: "Análise Técnica", desc: "Análise biomecânica quadro a quadro de técnica, forma e padrões de movimento com pontuação de risco de lesão." },
    { icon: <Brain size={20} color={C.purple} />, title: "IA Tática para Times", desc: "Análise de formação em tempo real, gatilhos de pressão, timing de transição e reconhecimento de padrões adversários." },
    { icon: <TrendingUp size={20} color={C.purple} />, title: "Monitoramento de Performance", desc: "Curvas de progressão do atleta ao longo da temporada, janelas de pico de desempenho e sistemas de gestão de fadiga." },
    { icon: <Target size={20} color={C.purple} />, title: "Planos de Treino Personalizados", desc: "Programas semanais gerados por IA calibrados com dados físicos, função tática e calendário competitivo." },
    { icon: <Film size={20} color={C.purple} />, title: "Melhores Momentos com IA", desc: "Geração automática de pacotes de destaques com os momentos-chave, estatísticas e identidade visual do time." },
    { icon: <BarChart3 size={20} color={C.purple} />, title: "Dashboard de Evolução", desc: "Acompanhamento longitudinal do desenvolvimento do atleta com modelagem preditiva de potencial e trajetória de carreira." },
  ];

  return (
    <section style={{ padding:"120px 5%", background:C.navyDeep }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr", gap:80, alignItems:"start" }}>
          <Reveal>
            <div style={{ position:"sticky", top:100 }}>
              <div style={{ fontSize:11, color:C.purple, letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, marginBottom:16 }}>CAPACIDADES</div>
              <h2 className="syne" style={{ fontSize:"clamp(30px, 3.5vw, 46px)", fontWeight:800, letterSpacing:"-1.5px", color:C.gray, lineHeight:1.1, marginBottom:20 }}>
                Cada vantagem,<br />calculada.
              </h2>
              <p style={{ fontSize:15, color:C.grayMid, lineHeight:1.7, maxWidth:260 }}>
                Seis módulos principais trabalhando juntos — da técnica individual à estratégia do time.
              </p>
              <motion.button whileHover={{ x:4 }} style={{ background:"none", border:"none", color:C.purple, cursor:"pointer", display:"flex", alignItems:"center", gap:8, marginTop:28, fontSize:13, fontWeight:600, fontFamily:"DM Sans, sans-serif", padding:0 }}>
                Ver todas as funcionalidades <ChevronRight size={14} />
              </motion.button>
            </div>
          </Reveal>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2 }}>
            {features.map((f,i) => (
              <Reveal key={i} delay={i*0.07}>
                <motion.div whileHover={{ background:"rgba(132,115,185,0.07)", borderColor:"rgba(132,115,185,0.25)" }} transition={{ duration:0.2 }}
                  style={{ padding:"28px 24px", border:`1px solid rgba(255,255,255,0.06)`, borderRadius:14, cursor:"default" }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:C.purpleDim, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:18, border:`1px solid rgba(132,115,185,0.15)` }}>
                    {f.icon}
                  </div>
                  <h4 className="syne" style={{ fontSize:15, fontWeight:700, color:C.gray, marginBottom:10, letterSpacing:"-0.2px" }}>{f.title}</h4>
                  <p style={{ fontSize:13, color:C.grayMid, lineHeight:1.65 }}>{f.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── ANÁLISE DE TIMES ─────────────────────────────────────────────────────────
const TeamAnalytics = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Mapa de Calor", "Posse", "Vulnerabilidades", "Recomendações"];

  const TabContent = () => {
    if (activeTab === 0) return (
      <div style={{ position:"relative", height:280, borderRadius:12, background:"rgba(17,29,36,0.8)", border:"1px solid rgba(255,255,255,0.05)", overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <svg width="90%" height="90%" viewBox="0 0 400 220" style={{ opacity:0.9 }}>
          <rect x="20" y="10" width="360" height="200" rx="4" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <line x1="200" y1="10" x2="200" y2="210" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <circle cx="200" cy="110" r="35" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <rect x="20" y="70" width="50" height="80" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <rect x="330" y="70" width="50" height="80" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        </svg>
        {[[60,80,80],[100,120,55],[150,90,65],[200,140,50],[280,80,70],[330,110,60],[80,40,40]].map(([x,y,r],i)=>(
          <div key={i} style={{ position:"absolute", left:`${(x/400)*100}%`, top:`${(y/220)*100}%`, width:r, height:r, borderRadius:"50%", background:`radial-gradient(circle, rgba(132,115,185,0.5), transparent 70%)`, filter:"blur(12px)", transform:"translate(-50%,-50%)" }} />
        ))}
        <div style={{ position:"absolute", bottom:10, left:12, fontSize:10, color:C.grayMid }}>MAPA DE CALOR · PARTIDA COMPLETA · ZONAS DE ALTA INTENSIDADE</div>
      </div>
    );
    if (activeTab === 1) return (
      <div style={{ height:280, display:"flex", gap:20, alignItems:"center" }}>
        <div style={{ flex:1, height:"100%", background:"rgba(17,29,36,0.8)", borderRadius:12, border:"1px solid rgba(255,255,255,0.05)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12 }}>
          <div style={{ fontSize:11, color:C.grayMid, textTransform:"uppercase", letterSpacing:"0.06em" }}>Posse de Bola</div>
          <svg viewBox="0 0 120 120" width={120} height={120}>
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
            <circle cx="60" cy="60" r="50" fill="none" stroke={C.purple} strokeWidth="12" strokeDasharray={`${0.63*314} ${314}`} strokeDashoffset="78.5" strokeLinecap="round" style={{ transform:"rotate(-90deg)", transformOrigin:"center" }} />
            <text x="60" y="64" textAnchor="middle" fill={C.gray} fontSize="20" fontFamily="Syne" fontWeight="800">63%</text>
          </svg>
          <div style={{ display:"flex", gap:20 }}>
            <div style={{ textAlign:"center" }}><div style={{ fontSize:10, color:C.grayMid }}>Casa</div><div style={{ fontSize:14, fontWeight:700, color:C.purple, fontFamily:"Syne" }}>63%</div></div>
            <div style={{ textAlign:"center" }}><div style={{ fontSize:10, color:C.grayMid }}>Fora</div><div style={{ fontSize:14, fontWeight:700, color:C.grayDark, fontFamily:"Syne" }}>37%</div></div>
          </div>
        </div>
        <div style={{ flex:2, height:"100%", background:"rgba(17,29,36,0.8)", borderRadius:12, border:"1px solid rgba(255,255,255,0.05)", padding:20, display:"flex", flexDirection:"column", gap:12 }}>
          <div style={{ fontSize:11, color:C.grayMid, textTransform:"uppercase", letterSpacing:"0.06em" }}>Posse por Zona (%)</div>
          {[["Terço Defensivo",18,"#4A5560"],["Terço do Meio",45,C.purple],["Terço Ofensivo",37,C.purpleLight]].map(([zone,val,col],i) => (
            <div key={i}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                <span style={{ fontSize:12, color:C.grayMid }}>{zone}</span>
                <span style={{ fontSize:12, fontWeight:600, color:C.gray, fontFamily:"Syne" }}>{val}%</span>
              </div>
              <div style={{ height:5, background:"rgba(255,255,255,0.05)", borderRadius:3, overflow:"hidden" }}>
                <motion.div initial={{ width:0 }} whileInView={{ width:`${val}%` }} transition={{ duration:1, delay:i*0.1 }}
                  style={{ height:"100%", background:col, borderRadius:3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
    if (activeTab === 2) return (
      <div style={{ height:280, display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        {[
          { title:"Vulnerabilidade à Pressão Alta", severity:"Alta", color:"#ef4444", desc:"Sofre 73% dos gols sob pressão alta. Requer melhora na saída de bola sob pressão." },
          { title:"Exposição no Flanco Direito", severity:"Média", color:"#f59e0b", desc:"Sobreposições do lateral direito criam situações de 2x1. 42% dos ataques adversários vêm por esse corredor." },
          { title:"Defesa em Bolas Paradas", severity:"Alta", color:"#ef4444", desc:"Taxa de duelos aéreos vencidos: 44%. Marcações falham em escanteios no primeiro pau." },
          { title:"Velocidade de Transição", severity:"Baixa", color:"#22c55e", desc:"Tempo de recuperação de contrapressão está 2,1s acima da média da liga. Melhora leve necessária." },
        ].map((w,i) => (
          <Reveal key={i} delay={i*0.08}>
            <div style={{ background:"rgba(17,29,36,0.8)", border:`1px solid rgba(255,255,255,0.05)`, borderLeft:`3px solid ${w.color}`, borderRadius:10, padding:16, height:"100%" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                <div className="syne" style={{ fontSize:13, fontWeight:700, color:C.gray }}>{w.title}</div>
                <span style={{ fontSize:10, color:w.color, background:`${w.color}20`, padding:"2px 8px", borderRadius:100, fontWeight:600 }}>{w.severity}</span>
              </div>
              <p style={{ fontSize:12, color:C.grayMid, lineHeight:1.6 }}>{w.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    );
    return (
      <div style={{ height:280, display:"flex", flexDirection:"column", gap:12 }}>
        {[
          { n:1, text:"Implementar marcação por zona em bolas paradas — reduzir exposição aérea rotacionando a responsabilidade da zaga no primeiro pau.", tag:"Defensivo" },
          { n:2, text:"Introduzir bloco defensivo 4-2-3-1 para neutralizar pressão alta. Praticar triângulos de saída de bola a partir do goleiro com rondos semanais.", tag:"Construção" },
          { n:3, text:"O lateral direito deve atrasar a sobreposição até confirmar a posição de recuperação do volante. Treino de 15 min diários de forma em transição.", tag:"Estrutura" },
        ].map((r,i) => (
          <Reveal key={i} delay={i*0.1}>
            <div style={{ display:"flex", gap:14, background:"rgba(132,115,185,0.06)", border:"1px solid rgba(132,115,185,0.15)", borderRadius:12, padding:"16px 20px", alignItems:"flex-start" }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background:C.purple, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span style={{ fontSize:12, fontWeight:800, color:"white", fontFamily:"Syne" }}>{r.n}</span>
              </div>
              <div style={{ flex:1 }}><p style={{ fontSize:13, color:C.gray, lineHeight:1.6 }}>{r.text}</p></div>
              <span style={{ fontSize:10, color:C.purple, background:C.purpleDim, padding:"3px 10px", borderRadius:100, fontWeight:600, flexShrink:0, border:"1px solid rgba(132,115,185,0.2)" }}>{r.tag}</span>
            </div>
          </Reveal>
        ))}
      </div>
    );
  };

  return (
    <section id="teams" style={{ padding:"120px 5%", background:`linear-gradient(180deg, ${C.navyDeep} 0%, ${C.navy} 60%, ${C.navyDeep} 100%)` }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:80, alignItems:"start" }}>
          <div>
            <Reveal>
              <div style={{ fontSize:11, color:C.purple, letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, marginBottom:16 }}>INTELIGÊNCIA DE TIME</div>
              <h2 className="syne" style={{ fontSize:"clamp(30px, 3.5vw, 46px)", fontWeight:800, letterSpacing:"-1.5px", color:C.gray, lineHeight:1.1, marginBottom:20 }}>
                Análise tática<br />em nível profissional.
              </h2>
              <p style={{ fontSize:15, color:C.grayMid, lineHeight:1.7, marginBottom:36 }}>
                A mesma infraestrutura de análise usada pelas principais academias — agora disponível para todos os clubes. Dados reais, insights reais, vantagem competitiva real.
              </p>
              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                {["Reconhecimento de formação em tempo real","Relatórios de scouting adversário automatizados","Exportação para formatos de lousa tática","Análise de tendências em múltiplas partidas"].map((item,i) => (
                  <Reveal key={i} delay={0.1+i*0.07}>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ width:20, height:20, borderRadius:"50%", background:C.purpleDim, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        <Check size={11} color={C.purple} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize:14, color:C.grayMid }}>{item}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div style={{ background:"rgba(28,46,56,0.5)", border:"1px solid rgba(132,115,185,0.15)", borderRadius:18, padding:24, backdropFilter:"blur(10px)" }}>
              <div style={{ display:"flex", gap:4, marginBottom:24, background:"rgba(17,29,36,0.5)", borderRadius:10, padding:4 }}>
                {tabs.map((t,i) => (
                  <button key={i} onClick={() => setActiveTab(i)}
                    style={{ flex:1, padding:"7px 4px", borderRadius:7, border:"none", background:activeTab===i?C.purple:"transparent", color:activeTab===i?"white":C.grayMid, fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:"DM Sans, sans-serif", transition:"all 0.2s", letterSpacing:"0.02em" }}>
                    {t}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={activeTab} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }} transition={{ duration:0.25 }}>
                  <TabContent />
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media (max-width: 900px) { #teams > div > div { grid-template-columns: 1fr !important; gap: 48px !important; } }`}</style>
    </section>
  );
};

// ─── PREÇOS ───────────────────────────────────────────────────────────────────
const Pricing = () => {
  const [annual, setAnnual] = useState(true);
  const plans = [
    {
      name: "Gratuito",
      price: { monthly: 0, annual: 0 },
      desc: "Para atletas individuais que estão começando.",
      features: ["5 análises de vídeo/mês","Mapas de calor básicos","Pontuação de performance individual","Acesso ao app mobile","Suporte da comunidade"],
      cta: "Começar Grátis",
    },
    {
      name: "Pro",
      price: { monthly: 49, annual: 39 },
      desc: "Para atletas sérios e pequenos times.",
      features: ["Análises de vídeo ilimitadas","Suite tática de IA completa","Planos de treino personalizados","Melhores momentos com IA","Dashboard de evolução de performance","Suporte prioritário"],
      cta: "Testar o Pro Grátis",
    },
    {
      name: "Elite",
      price: { monthly: 129, annual: 99 },
      desc: "Para academias e clubes profissionais.",
      features: ["Tudo do Pro","Suite completa de análise de times","Relatórios de scouting adversário","Marca personalizada e exportações","Acesso à API","Conta dedicada para treinador","Onboarding personalizado"],
      cta: "Falar com Vendas",
      highlight: true,
    },
  ];

  return (
    <section id="pricing" style={{ padding:"120px 5%", background:C.navyDeep, position:"relative" }}>
      <div style={{ position:"absolute", right:"5%", top:"20%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(132,115,185,0.08) 0%, transparent 70%)", filter:"blur(40px)", pointerEvents:"none" }} />
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:64 }}>
            <div style={{ fontSize:11, color:C.purple, letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, marginBottom:16 }}>PREÇOS</div>
            <h2 className="syne" style={{ fontSize:"clamp(32px, 4vw, 50px)", fontWeight:800, letterSpacing:"-1.5px", color:C.gray, marginBottom:16 }}>
              Para todos os níveis.
            </h2>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12, marginTop:24 }}>
              <span style={{ fontSize:13, color:annual?C.grayMid:C.gray }}>Mensal</span>
              <button onClick={() => setAnnual(!annual)} style={{ width:44, height:24, borderRadius:12, border:"none", background:annual?C.purple:C.grayDark, cursor:"pointer", position:"relative", transition:"background 0.3s" }}>
                <motion.div animate={{ x:annual?22:2 }} transition={{ type:"spring", stiffness:500, damping:30 }}
                  style={{ position:"absolute", top:3, width:18, height:18, borderRadius:"50%", background:"white" }} />
              </button>
              <span style={{ fontSize:13, color:annual?C.gray:C.grayMid }}>Anual</span>
              <span style={{ fontSize:11, color:"#22c55e", background:"rgba(34,197,94,0.1)", padding:"2px 8px", borderRadius:100 }}>Economize 20%</span>
            </div>
          </div>
        </Reveal>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:16, alignItems:"start" }}>
          {plans.map((p,i) => (
            <Reveal key={i} delay={i*0.12} y={20}>
              <motion.div whileHover={{ y:-4 }} transition={{ duration:0.3 }}
                style={{ borderRadius:20, padding:28, position:"relative", overflow:"hidden",
                  background: p.highlight ? `linear-gradient(160deg, rgba(132,115,185,0.18) 0%, rgba(28,46,56,0.8) 100%)` : "rgba(255,255,255,0.02)",
                  border: p.highlight ? `1px solid rgba(132,115,185,0.4)` : `1px solid rgba(255,255,255,0.07)`,
                  boxShadow: p.highlight ? `0 0 60px rgba(132,115,185,0.15), 0 20px 40px rgba(0,0,0,0.4)` : "none",
                  marginTop: p.highlight ? -8 : 0 }}>
                {p.highlight && (
                  <>
                    <div style={{ position:"absolute", top:0, left:"20%", right:"20%", height:2, background:`linear-gradient(90deg, transparent, ${C.purple}, transparent)` }} />
                    <div style={{ position:"absolute", top:16, right:16, background:`linear-gradient(135deg, ${C.purple}, #6B5FA0)`, color:"white", fontSize:10, fontWeight:700, padding:"4px 10px", borderRadius:100, letterSpacing:"0.05em" }}>MAIS POPULAR</div>
                  </>
                )}
                <div style={{ marginBottom:24 }}>
                  <div className="syne" style={{ fontSize:14, fontWeight:700, color:p.highlight?C.purpleLight:C.grayMid, letterSpacing:"0.05em", textTransform:"uppercase", marginBottom:10 }}>{p.name}</div>
                  <div style={{ display:"flex", alignItems:"baseline", gap:4, marginBottom:8 }}>
                    <span className="syne" style={{ fontSize:46, fontWeight:800, color:C.gray, letterSpacing:"-2px" }}>
                      {p.price[annual?"annual":"monthly"]===0 ? "Grátis" : `R$${p.price[annual?"annual":"monthly"]}`}
                    </span>
                    {p.price.monthly>0 && <span style={{ fontSize:13, color:C.grayMid }}>/mês</span>}
                  </div>
                  <p style={{ fontSize:13, color:C.grayMid }}>{p.desc}</p>
                </div>
                <div style={{ borderTop:`1px solid rgba(255,255,255,0.07)`, paddingTop:24, marginBottom:28 }}>
                  {p.features.map((f,j) => (
                    <div key={j} style={{ display:"flex", gap:10, alignItems:"center", marginBottom:12 }}>
                      <div style={{ width:18, height:18, borderRadius:"50%", background:p.highlight?C.purpleDim:"rgba(255,255,255,0.04)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        <Check size={10} color={p.highlight?C.purple:C.grayMid} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize:13, color:C.grayMid }}>{f}</span>
                    </div>
                  ))}
                </div>
                <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}
                  style={{ width:"100%", padding:"13px 0", borderRadius:10, border:"none", background:p.highlight?`linear-gradient(135deg, ${C.purple}, #6B5FA0)`:"rgba(255,255,255,0.06)", color:p.highlight?"white":C.gray, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"DM Sans, sans-serif", boxShadow:p.highlight?`0 4px 20px rgba(132,115,185,0.4)`:"none", letterSpacing:"0.02em" }}>
                  {p.cta}
                </motion.button>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 900px) { #pricing > div > div:last-child { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
};

// ─── DEPOIMENTOS ──────────────────────────────────────────────────────────────
const Testimonials = () => {
  const testimonials = [
    {
      quote: "A SkillCam identificou um problema recorrente na nossa organização defensiva que tínhamos ignorado por duas temporadas. Em quatro semanas de trabalho direcionado, nossos gols sofridos caíram 40%.",
      name: "Rodrigo Almeida",
      role: "Técnico Principal, FC Horizonte Sub-21",
      rating: 5, avatar: "RA",
    },
    {
      quote: "O plano de treino personalizado mudou completamente minha abordagem nas semanas de recuperação. Meus números de sprint melhoraram e não tive nenhuma lesão muscular em oito meses.",
      name: "Yasmine Osei",
      role: "Meia Profissional, FK Djurgården",
      rating: 5, avatar: "YO",
    },
    {
      quote: "Usamos a SkillCam para scouting agora. Os relatórios de adversários nos economizam dez horas de análise manual por partida. Tornou-se tão essencial quanto nossa sala de vídeo.",
      name: "Tomáš Kratochvíl",
      role: "Diretor de Futebol, SK Bohemians",
      rating: 5, avatar: "TK",
    },
    {
      quote: "Enviei meu primeiro vídeo numa terça-feira. Na manhã de quarta, já tinha uma análise técnica de 12 páginas com exercícios adaptados às minhas exatas fraquezas. Simplesmente incrível.",
      name: "Dani Pryor",
      role: "Atacante Semi-profissional, 23 anos",
      rating: 5, avatar: "DP",
    },
  ];

  return (
    <section style={{ padding:"100px 5%", background:`linear-gradient(180deg, ${C.navyDeep} 0%, ${C.navy} 100%)` }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <Reveal>
          <div style={{ marginBottom:60 }}>
            <div style={{ fontSize:11, color:C.purple, letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, marginBottom:16 }}>DEPOIMENTOS</div>
            <h2 className="syne" style={{ fontSize:"clamp(30px, 4vw, 46px)", fontWeight:800, letterSpacing:"-1.5px", color:C.gray }}>
              Confiado por treinadores<br />e atletas do mundo todo.
            </h2>
          </div>
        </Reveal>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:16 }}>
          {testimonials.map((t,i) => (
            <Reveal key={i} delay={i*0.1}>
              <motion.div whileHover={{ borderColor:"rgba(132,115,185,0.3)" }} transition={{ duration:0.2 }}
                style={{ padding:"28px 32px", borderRadius:16, background:i%2===0?"rgba(28,46,56,0.5)":"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ display:"flex", gap:2, marginBottom:16 }}>
                  {Array(t.rating).fill(0).map((_,j) => <Star key={j} size={13} color={C.purple} fill={C.purple} />)}
                </div>
                <p style={{ fontSize:15, color:C.gray, lineHeight:1.75, marginBottom:24, fontStyle:"italic", fontWeight:300 }}>"{t.quote}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:`linear-gradient(135deg, ${C.purple}, #6B5FA0)`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <span style={{ fontSize:13, fontWeight:700, color:"white", fontFamily:"Syne" }}>{t.avatar}</span>
                  </div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:600, color:C.gray }}>{t.name}</div>
                    <div style={{ fontSize:12, color:C.grayMid }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 768px) { section > div > div:last-child { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
};

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const FAQ = () => {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q:"Quais esportes a SkillCam AI suporta?", a:"A SkillCam suporta atualmente futebol, basquete e futsal com paridade total de funcionalidades. Tênis e rúgbi estão em beta. Estamos expandindo para mais 12 esportes ao longo de 2025." },
    { q:"Que tipo de câmera eu preciso?", a:"Qualquer câmera capaz de gravar em 1080p/30fps ou superior funciona — incluindo smartphones modernos. Para times, suportamos câmeras grande-angulares em tripé, filmagem com drone e sistemas de câmera existentes nos estádios." },
    { q:"Como a IA garante a precisão das análises?", a:"Nossos modelos de visão computacional foram treinados com 2,3 milhões de horas de partidas em níveis profissional e amador. Validamos continuamente contra análises manuais de especialistas, mantendo uma taxa de precisão de 94,2% nos principais indicadores de performance." },
    { q:"Minhas filmagens são privadas?", a:"Sim. Todas as filmagens enviadas são criptografadas em repouso e em trânsito. Nunca compartilhamos seus dados nem os usamos para treinar modelos externos sem consentimento explícito. Clientes enterprise podem solicitar ambientes de isolamento total de dados." },
    { q:"Posso testar a SkillCam antes de assinar um plano?", a:"Com certeza. Nosso plano Gratuito oferece 5 análises completas por mês indefinidamente. Os planos Pro e Elite incluem um teste gratuito de 14 dias sem necessidade de cartão de crédito." },
    { q:"Como funciona o onboarding de times no plano Elite?", a:"Toda assinatura Elite inclui um especialista de onboarding dedicado que cuida da consultoria de configuração de câmera, cadastro do elenco e uma sessão de treinamento de 2 horas para a comissão técnica. A maioria dos times está totalmente operacional em 48 horas." },
  ];

  return (
    <section id="contact" style={{ padding:"100px 5%", background:C.navyDeep }}>
      <div style={{ maxWidth:760, margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div style={{ fontSize:11, color:C.purple, letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, marginBottom:16 }}>FAQ</div>
            <h2 className="syne" style={{ fontSize:"clamp(30px, 4vw, 46px)", fontWeight:800, letterSpacing:"-1.5px", color:C.gray }}>Perguntas frequentes.</h2>
          </div>
        </Reveal>
        <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
          {faqs.map((f,i) => (
            <Reveal key={i} delay={i*0.05}>
              <motion.div style={{ borderRadius:12, overflow:"hidden", border:open===i?`1px solid rgba(132,115,185,0.25)`:"1px solid rgba(255,255,255,0.06)", background:open===i?"rgba(132,115,185,0.06)":"rgba(255,255,255,0.02)", transition:"all 0.3s" }}>
                <button onClick={() => setOpen(open===i?null:i)}
                  style={{ width:"100%", padding:"20px 24px", background:"none", border:"none", display:"flex", justifyContent:"space-between", alignItems:"center", cursor:"pointer", color:C.gray, fontFamily:"DM Sans, sans-serif" }}>
                  <span style={{ fontSize:15, fontWeight:500, textAlign:"left" }}>{f.q}</span>
                  <motion.div animate={{ rotate:open===i?180:0 }} transition={{ duration:0.3 }}>
                    <ChevronDown size={18} color={C.grayMid} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {open===i && (
                    <motion.div initial={{ height:0 }} animate={{ height:"auto" }} exit={{ height:0 }} transition={{ duration:0.3 }} style={{ overflow:"hidden" }}>
                      <div style={{ padding:"0 24px 20px", fontSize:14, color:C.grayMid, lineHeight:1.7 }}>{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CTA BANNER ───────────────────────────────────────────────────────────────
const CTABanner = () => (
  <section style={{ padding:"80px 5%", background:C.navyDeep }}>
    <Reveal>
      <div style={{ maxWidth:1280, margin:"0 auto", background:`linear-gradient(135deg, rgba(132,115,185,0.2) 0%, rgba(28,46,56,0.8) 100%)`, border:`1px solid rgba(132,115,185,0.25)`, borderRadius:24, padding:"60px 5%", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:32, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"-5%", top:"-30%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(132,115,185,0.12) 0%, transparent 70%)", pointerEvents:"none" }} />
        <div>
          <h2 className="syne" style={{ fontSize:"clamp(26px, 3.5vw, 40px)", fontWeight:800, letterSpacing:"-1.5px", color:C.gray, marginBottom:12 }}>
            Pronto para ver seu jogo com clareza?
          </h2>
          <p style={{ fontSize:15, color:C.grayMid, maxWidth:420 }}>
            Junte-se a mais de 180 clubes e 12.000 atletas que já usam a SkillCam para fechar a lacuna entre potencial e performance.
          </p>
        </div>
        <motion.button whileHover={{ scale:1.04, boxShadow:`0 10px 40px rgba(132,115,185,0.5)` }} whileTap={{ scale:0.97 }}
          style={{ background:`linear-gradient(135deg, ${C.purple}, #6B5FA0)`, color:"white", border:"none", borderRadius:12, padding:"16px 32px", fontSize:15, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", gap:10, fontFamily:"DM Sans, sans-serif", boxShadow:`0 4px 24px rgba(132,115,185,0.4)` }}>
          Começar grátis — sem cartão <ArrowRight size={16} />
        </motion.button>
      </div>
    </Reveal>
  </section>
);

// ─── FOOTER ───────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ padding:"60px 5% 36px", background:C.navyDeep, borderTop:`1px solid rgba(255,255,255,0.05)` }}>
    <div style={{ maxWidth:1280, margin:"0 auto" }}>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:48 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
            <div style={{ width:30, height:30, borderRadius:7, background:`linear-gradient(135deg, ${C.purple}, ${C.purpleLight})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Activity size={15} color="white" strokeWidth={2.5} />
            </div>
            <span className="syne" style={{ fontWeight:700, fontSize:15, color:C.gray }}>SkillCam<span style={{ color:C.purple }}> AI</span></span>
          </div>
          <p style={{ fontSize:13, color:C.grayMid, lineHeight:1.7, maxWidth:240 }}>
            Análise esportiva com IA para atletas, treinadores e clubes que se recusam a deixar performance na mesa.
          </p>
          <div style={{ display:"flex", gap:10, marginTop:20 }}>
            {["TW","LI","IG","YT"].map(s => (
              <div key={s} style={{ width:32, height:32, borderRadius:8, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:C.grayMid, fontWeight:700, cursor:"pointer" }}>{s}</div>
            ))}
          </div>
        </div>
        {[
          { title:"Produto", items:["Funcionalidades","Preços","Atualizações","Roadmap","Docs da API"] },
          { title:"Empresa", items:["Sobre nós","Carreiras","Blog","Imprensa","Parceiros"] },
          { title:"Suporte", items:["Central de Ajuda","Contato","Status","Privacidade","Termos de Uso"] },
        ].map((col,i) => (
          <div key={i}>
            <div style={{ fontSize:11, fontWeight:700, color:C.gray, letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:16 }}>{col.title}</div>
            {col.items.map(item => (
              <div key={item} style={{ fontSize:13, color:C.grayMid, marginBottom:10, cursor:"pointer", transition:"color 0.2s" }}
                onMouseEnter={e => e.target.style.color=C.gray}
                onMouseLeave={e => e.target.style.color=C.grayMid}>
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop:"1px solid rgba(255,255,255,0.05)", paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <span style={{ fontSize:12, color:C.grayDark }}>© 2025 SkillCam AI Technologies Ltda. Todos os direitos reservados.</span>
        <span style={{ fontSize:12, color:C.grayDark }}>Feito para atletas que pensam em dados.</span>
      </div>
    </div>
    <style>{`@media (max-width: 768px) { footer > div > div:first-child { grid-template-columns: 1fr 1fr !important; } }`}</style>
  </footer>
);

export default function App() {
  return (
    <>
      <StyleTag />
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <TeamAnalytics />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </>
  );
}