import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import {
  AnimatePresence, MotionConfig, motion, useMotionValue, useScroll, useSpring,
  useTransform, useReducedMotion, type MotionValue,
} from "framer-motion";
import { ReactLenis } from "lenis/react";

/* ---------- assets ---------- */
const images = import.meta.glob("/src/assets/**/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG}", {
  eager: true, import: "default",
}) as Record<string, string>;
const list = Object.entries(images).map(([p, src]) => ({
  name: p.split("/").pop()!.replace(/\.\w+$/, "").toLowerCase().replace(/[^a-z]/g, ""), src,
}));
const pick = (test: (n: string) => boolean) => list.find((f) => test(f.name))?.src;
// If a picture lands in the wrong place, replace its line with a direct import.
const IMG = {
  hero: pick((n) => n.includes("hero")),
  front: pick((n) => n.includes("front")),
  cap: pick((n) => n.includes("cap")),
  exploded: pick((n) => n.includes("explod")),
  writing: pick((n) => n.includes("writ")),
  box: pick((n) => n.includes("box") && !n.includes("pen")),
  boxPen: pick((n) => n.includes("box") && n.includes("pen")),
};

const PREBOOK = "mailto:mohammedharis2805@gmail.com?subject=Pre-book%20Bharat%20Series%2001";
const NOTIFY = "mailto:mohammedharis2805@gmail.com?subject=Notify%20me%20about%20Series%2002";
const LAUNCH = new Date("2027-01-26T00:00:00+05:30").getTime();
const words = ["भारत", "ভারত", "భారత్", "பாரதம்", "بھارت", "ભારત", "ಭಾರತ", "ଭାରତ", "ഭാരതം", "ਭਾਰਤ", "ভাৰত", "भारतम्", "ڀارت", "ᱵᱷᱟᱨᱚᱛ", "भारत"];
const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- building blocks ---------- */
const Pic = ({ src, alt, className = "" }: { src?: string; alt: string; className?: string }) =>
  src ? <img src={src} alt={alt} className={className} draggable={false} /> : <div className="missing">Add the {alt.toLowerCase()} image to src/assets</div>;

const Reveal = ({ children, tag = "" }: { children: ReactNode; tag?: string }) => (
  <motion.div
    className="reveal-block"
    initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.95, ease }}
  >
    {tag && <span className="eyebrow">{tag}</span>}
    {children}
  </motion.div>
);

function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 22 });
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 100, damping: 22 });
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <div className={"stage3d " + className} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
      <motion.div className="stage3d-inner" style={{ rotateX, rotateY }}>{children}</motion.div>
    </div>
  );
}

/* A tall section whose contents stay pinned while scroll drives the motion */
function Pinned({ id, className, children }: { id: string; className: string; children: (p: MotionValue<number>) => ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <section ref={ref} id={id} className={"pinned " + className}><div className="stick">{children(p)}</div></section>;
}

function Hero({ p }: { p: MotionValue<number> }) {
  const still = useReducedMotion();
  const wordY = useTransform(p, [0, 1], still ? [0, 0] : [0, -220]);
  const scale = useTransform(p, [0, 1], still ? [1, 1] : [1, 1.3]);
  const rotate = useTransform(p, [0, 1], still ? [0, 0] : [0, -8]);
  const fade = useTransform(p, [0.55, 0.9], [1, 0]);
  return (
    <>
      <motion.h1 style={{ y: wordY }}>BHARAT</motion.h1>
      <motion.div className="hero-pen" style={{ scale, rotate }}><Tilt><Pic src={IMG.hero} alt="Hero view" /></Tilt></motion.div>
      <motion.div className="hero-foot" style={{ opacity: fade }}>
        <p>Series 01. A premium metal pen inspired by India’s identity and heritage.</p>
        <div className="actions"><a className="btn solid" href={PREBOOK}>Pre-book now</a><a className="btn" href="#front">Explore</a></div>
      </motion.div>
    </>
  );
}

function Exploded() {
  return (
    <section id="inside" className="inside-still">
      <div className="section-head">
        <span className="eyebrow">03 — Architecture</span>
        <h2>Every part, considered.</h2>
      </div>
      <div className="explode">
        <Pic src={IMG.exploded} alt="Exploded view" />
      </div>
      <div className="parts">
        <p><span className="idx">01</span><b>Body</b>Premium aluminium with a matte finish.</p>
        <p><span className="idx">02</span><b>Grip</b>Comfortable rubberised hold, carefully balanced.</p>
        <p><span className="idx">03</span><b>Refill</b>Proposed 0.7 mm hybrid or low-viscosity oil ink.</p>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section id="writing" className="writing split">
      <div className="writing-frame">
        <Pic src={IMG.writing} alt="Writing view" />
      </div>
      <Reveal tag="04 — In Hand">
        <h2>Made to be used.</h2>
        <p>Smooth, consistent writing for every day, in a ballpoint designed to be refillable.</p>
      </Reveal>
    </section>
  );
}

function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((LAUNCH - now) / 1000));
  const parts = [[Math.floor(s / 86400), "days"], [Math.floor(s / 3600) % 24, "hours"], [Math.floor(s / 60) % 60, "min"], [s % 60, "sec"]] as const;
  return <div className="count">{parts.map(([v, l]) => <div key={l}><b>{String(v).padStart(2, "0")}</b><span>{l}</span></div>)}</div>;
}

/* Slower, unhurried multilingual sequence that cross-fades cleanly into the Bharat wordmark. */
function Splash({ done }: { done: () => void }) {
  const names = [...new Set(words)];
  const [i, setI] = useState(0);
  const still = useReducedMotion();
  const end = still || i >= names.length;
  const progress = Math.min(1, (i + (end ? 1 : 0.4)) / (names.length + 1));

  useEffect(() => {
    const delay = end ? 1250 : i === names.length - 1 ? 460 : 340;
    const timer = window.setTimeout(
      end ? done : () => setI((current) => current + 1),
      delay,
    );
    return () => window.clearTimeout(timer);
  }, [i, names.length, end, done]);

  return (
    <motion.div
      className="bh splash"
      role="status"
      aria-label="Loading Bharat Series 01"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: "blur(10px)",
        transition: { duration: 1.35, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      <motion.div
        className="splash-mark"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease }}
      >
        <span className="splash-kicker">A COLLECTIBLE WRITING INSTRUMENT</span>
        <div className="splash-stage">
          <AnimatePresence mode="sync">
            {end ? (
              <motion.strong
                key="bharat"
                className="final"
                initial={{ opacity: 0, y: 12, scale: 0.97, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.05, ease }}
              >
                BHARAT
              </motion.strong>
            ) : (
              <motion.strong
                key={names[i]}
                initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                transition={{ duration: 0.52, ease }}
              >
                {names[i]}
              </motion.strong>
            )}
          </AnimatePresence>
        </div>
        <span className="splash-rule">
          <i style={{ transform: `scaleX(${progress})` }} />
        </span>
        <span className="splash-caption">DESIGNED IN INDIA</span>
      </motion.div>
      <motion.div
        className="splash-orbit"
        initial={{ opacity: 0, scale: 0.88, rotate: -14 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 2.2, ease }}
      />
    </motion.div>
  );
}

/* ---------- page (navbar and footer live in your own files) ---------- */
export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [finish] = useState(() => () => setLoading(false));
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <AnimatePresence>
        {loading && <Splash done={finish} />}
      </AnimatePresence>

      <ReactLenis root options={{ lerp: 0.075, duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.15 }}>
      <main className={"bh" + (loading ? " is-loading" : " ready")}>
        <Pinned id="home" className="hero">{(p) => <Hero p={p} />}</Pinned>

        <section id="front" className="split">
          <Tilt className="frame"><Pic src={IMG.front} alt="Front view" /></Tilt>
          <Reveal tag="01 — Profile">
            <h2>Quiet form. Distinct identity.</h2>
            <p>A minimal matte body with a tricolour-inspired treatment and Ashoka Chakra-inspired detailing. An everyday instrument that carries a story.</p>
          </Reveal>
        </section>

        <section id="cap" className="split flip">
          <Reveal tag="02 — Hardware">
            <h2>A clip drawn from the sword.</h2>
            <p>The sword-inspired cap clip and distinctive cap architecture give the pen its signature.</p>
          </Reveal>
          <Tilt className="frame"><Pic src={IMG.cap} alt="Cap view" /></Tilt>
        </section>

        <Exploded />
        <Writing />

        <section id="box" className="center showcase">
          <Reveal tag="05 — Packaging">
            <h2>Opened like a keepsake.</h2>
            <p>A rigid matte-black box with minimalist Bharat branding in a design featuring 15 Indian languages.</p>
          </Reveal>
          <Tilt className="wide box-frame"><Pic src={IMG.box} alt="Box view" /></Tilt>
        </section>

        <div className="marquee" aria-label="Bharat in Indian languages">
          <div>{[...words, ...words].map((w, i) => <span key={i} aria-hidden={i >= words.length}>{w}</span>)}</div>
        </div>

        <section id="gift" className="split editorial-set">
          <Tilt className="frame frame-set"><Pic src={IMG.boxPen} alt="Box and pen view" /></Tilt>
          <Reveal tag="06 — Edition">
            <h2>The complete gift set.</h2>
            <ul>
              <li>Bharat Series 01 pen</li>
              <li>Dedicated pen stand</li>
              <li>White presentation cloth</li>
              <li>Story and appreciation card</li>
              <li>Seed packet with planting information</li>
            </ul>
            <p>For collectors, professionals, corporate gifting and the Indian diaspora.</p>
          </Reveal>
        </section>

        <section id="prebook" className="center prebook-band">
          <Reveal tag="07 — Release">
            <h2>Arriving Republic Day</h2>
            <p>Planned launch: 26 January 2027</p>
          </Reveal>
          <Countdown />
          <a className="btn solid" href={PREBOOK}>Pre-book now</a>
        </section>

        <section id="upcoming" className="center upcoming-band">
          <Reveal tag="08 — Archive">
            <h2>Something else is taking shape.</h2>
            <p>Future editions may bring new themes and collectible variations.</p>
          </Reveal>
          <div className="teasers">
            {["Series 02", "Series 03"].map((s, i) => (
              <Tilt key={s}><article><div className={"ghost g" + i} /><h3>{s}</h3><p>Not yet revealed</p><a className="btn" href={NOTIFY}>Notify me</a></article></Tilt>
            ))}
          </div>
        </section>
      </main>
      </ReactLenis>
    </MotionConfig>
  );
}

const css = `
@import url('https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,800,900&display=swap');

.bh{
  --g:#c6a355;
  --s:#b4b8be;
  --line:#ffffff22;
  --line-soft:#ffffff14;
  --surface:#0c0c0d;
  --surface-raised:#111113;
  background:#000;
  color:#f7f7f5;
  font:400 16px/1.65 'Satoshi',sans-serif;
  overflow-x:clip;
  text-align:left;
  isolation:isolate;
  -webkit-font-smoothing:antialiased;
  text-rendering:optimizeLegibility;
}
.bh *{margin:0;padding:0;box-sizing:border-box;font-family:inherit}
.bh h1,.bh h2,.bh h3{font-weight:500;color:inherit;letter-spacing:-.045em}
.bh h2{font-size:clamp(2.35rem,4.7vw,4.85rem);line-height:1.02;margin-bottom:20px;max-width:13ch}
.bh h3{font-size:1.75rem}
.bh p{color:var(--s);max-width:52ch;font-size:clamp(.98rem,1.12vw,1.06rem);line-height:1.85}
.bh img{display:block;width:100%;height:auto;user-select:none}
.bh section{
  position:relative;
  padding:clamp(96px,11.5vw,168px) max(6vw,calc((100vw - 1440px)/2));
  scroll-margin-top:70px;
}
.bh section:not(.pinned)::before{
  content:"";
  position:absolute;
  top:0;
  left:min(6vw,calc((100vw - 1440px)/2));
  right:min(6vw,calc((100vw - 1440px)/2));
  height:1px;
  background:linear-gradient(90deg,transparent,#ffffff18 22%,#c6a35533 50%,#ffffff18 78%,transparent);
  pointer-events:none;
}
.bh .eyebrow{
  display:inline-flex;
  align-items:center;
  gap:10px;
  font-size:.7rem;
  font-weight:700;
  letter-spacing:.22em;
  text-transform:uppercase;
  color:var(--g);
  margin-bottom:14px;
}
.bh .eyebrow::before{
  content:"";
  width:22px;
  height:1px;
  background:currentColor;
  opacity:.75;
}
.bh .missing{border:1px dashed var(--line);padding:60px 20px;text-align:center;color:var(--s);min-height:220px}
.bh .is-loading{visibility:hidden}

/* Splash: slower, cross-faded multilingual sequence with smooth release. */
.bh.splash{
  position:fixed;inset:0;z-index:9999;
  display:grid;place-items:center;overflow:hidden;
  background:
    radial-gradient(ellipse at 50% 48%,#1e1c16 0%,#0b0b0c 44%,#000 78%);
  color:#f7f7f5;
  perspective:1000px;
}
.bh.splash::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(110deg,transparent 18%,#c6a3550d 48%,transparent 78%);
  transform:translateX(-35%);animation:splash-sheen 6.5s ease-in-out infinite;
}
.bh.splash::after{
  content:"";position:absolute;width:min(72vw,760px);aspect-ratio:1;border-radius:50%;
  border:1px solid #c6a3551c;box-shadow:0 0 120px #c6a3550c,inset 0 0 100px #c6a35508;
  pointer-events:none;
}
.bh .splash-mark{position:relative;z-index:2;display:flex;align-items:center;flex-direction:column;gap:18px;text-align:center}
.bh .splash-kicker,.bh .splash-caption{font-size:9px;letter-spacing:.28em;color:#9a9589;font-weight:600}
.bh .splash-stage{
  position:relative;
  display:grid;
  place-items:center;
  min-height:clamp(5.2rem,14vw,9.6rem);
  min-width:min(86vw,640px);
}
.bh.splash strong{
  grid-area:1/1;
  display:block;
  font-size:clamp(3.3rem,10.5vw,7.4rem);
  font-weight:500;
  line-height:1.08;
  letter-spacing:.03em;
  will-change:transform,opacity,filter;
}
.bh.splash strong.final{
  font-size:clamp(3.5rem,11.5vw,8rem);
  background:linear-gradient(110deg,#fff 15%,#d8c69e 55%,#a8adb4 90%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.bh .splash-rule{display:block;width:clamp(140px,22vw,240px);height:1px;background:#ffffff1c;overflow:hidden;margin-top:8px}
.bh .splash-rule i{
  display:block;width:100%;height:100%;
  background:linear-gradient(90deg,transparent,var(--g),#f3e5c1,transparent);
  transform-origin:left;
  transition:transform .55s cubic-bezier(.22,1,.36,1);
}
.bh .splash-orbit{position:absolute;width:min(54vw,540px);aspect-ratio:1;border:1px solid #ffffff0a;border-radius:50%;pointer-events:none}
@keyframes splash-sheen{0%,100%{transform:translateX(-45%);opacity:.25}50%{transform:translateX(45%);opacity:.75}}

/* Hero intentionally retains its original layout and scroll-led composition. */
.bh .pinned{padding:0}
.bh .hero{height:200svh}
.bh .stick{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 6vw 28px}
.bh .hero .stick{background:radial-gradient(circle at 50% 40%,#232326,#000 65%)}
.bh .hero h1{position:absolute;top:16%;font-weight:400;font-size:22vw;line-height:1;background:linear-gradient(#fff,#777 65%,#000);-webkit-background-clip:text;background-clip:text;color:transparent}
.bh .hero-pen{position:relative;flex:1;min-height:0;width:100%;display:grid;place-items:center}
.bh .hero-pen .stage3d{width:min(900px,100%)}
.bh .hero-pen img{max-height:58svh;object-fit:contain}
.bh .hero-foot{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:20px}
.bh .actions{display:flex;gap:12px}
.bh .btn{
  display:inline-flex;align-items:center;justify-content:center;min-height:50px;
  border:1px solid #c6a35580;color:#f7f7f5;text-decoration:none;
  padding:13px 28px;font-size:.78rem;font-weight:700;letter-spacing:.08em;
  text-transform:uppercase;transition:background .35s ease,border-color .35s ease,color .35s ease,transform .35s ease;
}
.bh .btn:hover{background:#c6a35522;border-color:var(--g);transform:translateY(-2px)}
.bh .btn.solid{background:var(--g);border-color:var(--g);color:#080808}
.bh .btn.solid:hover{background:#e0c27a;border-color:#e0c27a}
.bh .btn:focus-visible{outline:2px solid #fff;outline-offset:4px}
.bh .stage3d{perspective:1100px;width:100%}
.bh .stage3d-inner{transform-style:preserve-3d;will-change:transform}

/* Editorial product-detail sections with graded dark studio frames. */
.bh .split{
  display:grid;grid-template-columns:minmax(0,1.08fr) minmax(320px,.86fr);
  gap:clamp(44px,7vw,124px);align-items:center;
  max-width:1600px;margin-inline:auto;
}
.bh .split.flip{grid-template-columns:minmax(320px,.86fr) minmax(0,1.08fr)}
.bh .split>div:not(.stage3d):not(.writing-frame){max-width:540px}
.bh .split .stage3d,.bh .wide{
  position:relative;overflow:hidden;border:1px solid var(--line-soft);
  background:
    radial-gradient(ellipse at 50% 34%,#1e1c17 0%,#111113 48%,#070708 82%),
    linear-gradient(180deg,#ffffff06,transparent 42%);
  box-shadow:inset 0 1px 0 #ffffff14,0 32px 80px -44px #000;
}
.bh .split .stage3d::after,.bh .wide::after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(circle at 50% 50%,transparent 52%,#0000007a 100%);
}
.bh .frame{padding:clamp(22px,2.8vw,40px);border-radius:4px}
.bh .frame-set{
  background:
    radial-gradient(ellipse at 55% 40%,#211d15 0%,#101012 56%,#070708 88%);
}
.bh .frame img,.bh .wide img{
  filter:contrast(1.04) saturate(1.05) drop-shadow(0 28px 44px #000000b8);
  transition:transform .7s cubic-bezier(.22,1,.36,1),filter .7s cubic-bezier(.22,1,.36,1);
}
.bh .frame:hover img,.bh .wide:hover img{
  transform:scale(1.025);
  filter:contrast(1.07) saturate(1.09) drop-shadow(0 34px 54px #000000d4);
}
.bh .split .frame img{max-height:540px;object-fit:contain;margin-inline:auto}
.bh .split h2{max-width:11ch}
.bh .split p{max-width:45ch}

.bh .center{
  text-align:center;display:flex;flex-direction:column;align-items:center;gap:32px;
  max-width:1600px;margin-inline:auto;
}
.bh .center .eyebrow{justify-content:center}
.bh .center h2{max-width:15ch;margin-inline:auto}
.bh .center p{margin:0 auto 6px;max-width:56ch}
.bh .showcase{
  background:linear-gradient(180deg,#000,#080809 50%,#000);
}
/* Box container: exact snug fit to the image without extra void. */
.bh .wide{width:fit-content;max-width:min(960px,100%);padding:0;border-radius:4px;line-height:0}
.bh .box-frame .stage3d-inner{display:block;width:100%}
.bh .wide img{display:block;width:100%;height:auto;max-height:min(62svh,560px);object-fit:contain;margin-inline:auto}

/* Exploded view: completely still, clean studio presentation without scroll or 3D effects. */
.bh .inside-still{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:clamp(28px,4vw,44px);
  background:radial-gradient(ellipse at 50% 46%,#181714,#000 70%);
}
.bh .section-head{display:flex;flex-direction:column;align-items:center;text-align:center}
.bh .inside-still h2{max-width:none;text-align:center;margin-bottom:8px}
.bh .explode{
  width:min(1060px,100%);
  padding:clamp(18px,2.5vw,32px);
  border:1px solid var(--line-soft);
  border-radius:4px;
  background:radial-gradient(ellipse at 50% 50%,#191815 0%,#0b0b0c 68%,#040405 100%);
  box-shadow:inset 0 1px 0 #ffffff10;
}
.bh .explode img{
  display:block;
  width:100%;
  height:auto;
  max-height:52svh;
  object-fit:contain;
  margin-inline:auto;
}
.bh .parts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,3vw,42px);width:min(1060px,100%)}
.bh .parts p{
  border-top:1px solid #c6a35588;padding:16px 6px 0;font-size:.92rem;line-height:1.75;
  background:linear-gradient(180deg,#ffffff05,transparent 75%);
}
.bh .parts .idx{
  display:block;font-size:.68rem;letter-spacing:.2em;color:var(--g);font-weight:700;margin-bottom:6px;
}
.bh .parts b{display:block;color:#fff;font-size:1.12rem;font-weight:600;letter-spacing:-.02em;margin-bottom:6px}

/* Writing band: portrait 1048x1488 frame with zero shadow, matched ratio across viewports. */
.bh .writing.split{
  grid-template-columns:minmax(0,min(490px,44vw)) minmax(300px,1fr);
  gap:clamp(40px,6.5vw,112px);
  justify-content:center;
}
.bh .writing-frame{
  width:100%;
  aspect-ratio:1048 / 1488;
  max-height:min(82svh,760px);
  border-radius:4px;
  overflow:hidden;
  border:1px solid var(--line-soft);
  background:#070708;
  box-shadow:none;
}
.bh .writing-frame img{
  width:100%;
  height:100%;
  object-fit:cover;
  object-position:center;
  box-shadow:none;
  filter:none;
}

.bh ul{list-style:none;margin:18px 0 24px;border-top:1px solid var(--line-soft)}
.bh li{
  padding:13px 0 13px 18px;border-bottom:1px solid var(--line-soft);
  font-size:.98rem;color:#e6e5e2;position:relative;
}
.bh li::before{
  content:"";position:absolute;left:0;top:50%;transform:translateY(-50%);
  width:6px;height:6px;border-radius:50%;background:var(--g);opacity:.85;
}
.bh .marquee{overflow:hidden;direction:ltr;padding:28px 0;border-block:1px solid var(--line-soft);background:#050505}
.bh .marquee>div{display:flex;width:max-content;animation:bh-slide 52s linear infinite}
.bh .marquee span{padding:0 clamp(20px,3vw,42px);font-size:clamp(2rem,5vw,4rem);font-weight:400;letter-spacing:-.04em;color:#858585}
@keyframes bh-slide{to{transform:translateX(-50%)}}

.bh .prebook-band{
  background:radial-gradient(ellipse at 50% 25%,#1a1710 0%,#050506 62%,#000 100%);
}
.bh .count{display:flex;justify-content:center;gap:clamp(18px,4.5vw,64px);width:min(960px,100%)}
.bh .count>div{
  flex:1;min-width:96px;padding:24px 16px;
  border:1px solid var(--line-soft);border-radius:4px;
  background:linear-gradient(180deg,#12110e,#070708);
}
.bh .count b{display:block;font-weight:500;font-size:clamp(2.6rem,7vw,5.8rem);font-variant-numeric:tabular-nums;line-height:1;letter-spacing:-.06em}
.bh .count span{display:block;color:var(--g);font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;margin-top:12px}

.bh .upcoming-band{padding-bottom:clamp(110px,14vw,190px)}
.bh .teasers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;width:100%;max-width:960px}
.bh article{
  min-height:340px;border:1px solid var(--line-soft);border-radius:4px;padding:36px 28px;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;
  background:radial-gradient(ellipse at 50% 15%,#1c1b18,#080808 68%);
  transition:border-color .35s ease,background .35s ease,transform .35s ease;
}
.bh article:hover{border-color:#c6a35566;background:radial-gradient(ellipse at 50% 15%,#242117,#080808 70%);transform:translateY(-3px)}
.bh article p{font-size:.88rem}
.bh .ghost{width:18px;height:170px;border-radius:12px 12px 50% 50%;background:linear-gradient(90deg,#111,var(--s),#111);filter:blur(7px);rotate:28deg;margin-bottom:16px}
.bh .ghost.g1{background:linear-gradient(90deg,#111,var(--g),#111)}

.bh.ready .hero h1,.bh.ready .hero-pen,.bh.ready .hero-foot{animation:bh-in 1.3s cubic-bezier(.22,1,.36,1) forwards}
.bh .hero h1,.bh .hero-pen,.bh .hero-foot{opacity:0}
.bh.ready .hero-pen{animation-delay:.15s}
.bh.ready .hero-foot{animation-name:bh-show;animation-delay:.4s}
@keyframes bh-in{from{opacity:0;translate:0 50px}to{opacity:1;translate:0 0}}
@keyframes bh-show{from{translate:0 30px}to{opacity:1;translate:0 0}}

/* Tablet and mobile: deliberate image-first rhythm, no cramped side-by-side content. */
@media(max-width:1024px){
  .bh section{padding-inline:5vw}
  .bh .split,.bh .split.flip{grid-template-columns:minmax(0,1fr) minmax(0,.95fr);gap:5vw}
  .bh .writing.split{grid-template-columns:minmax(0,44vw) minmax(0,1fr);gap:5vw}
  .bh .writing-frame{max-height:min(72svh,640px)}
  .bh .split .frame{padding:18px}
  .bh .split h2{font-size:clamp(2.3rem,5.2vw,3.9rem)}
}
@media(max-width:800px){
  .bh{font-size:15px}
  .bh section{padding:76px 22px}
  .bh .pinned{padding:0}
  .bh section:not(.pinned)::before{left:22px;right:22px}
  .bh h2{font-size:clamp(2.25rem,9.6vw,3.45rem);line-height:1.04;text-wrap:balance;margin-bottom:14px}
  .bh p{font-size:.96rem;line-height:1.8}
  .bh .hero .stick{padding:76px 22px calc(20px + env(safe-area-inset-bottom))}
  .bh .hero h1{top:20%}
  .bh .hero-foot{justify-content:center;text-align:center}
  .bh .actions{width:100%;gap:10px}
  .bh .actions .btn{flex:1}
  .bh .btn{min-height:48px;padding:12px 16px;font-size:.7rem}
  .bh .split,.bh .split.flip,.bh .writing.split{
    display:flex;flex-direction:column;align-items:stretch;gap:26px;text-align:left;
  }
  .bh .split>.stage3d{order:-1}
  .bh .split>.stage3d,.bh .wide,.bh .explode{width:100%;max-width:none;flex:none}
  .bh .split .frame{padding:16px;border-radius:3px}
  .bh .split .frame img{max-height:360px;max-width:100%;object-fit:contain}
  .bh .split>div:not(.stage3d):not(.writing-frame){width:100%;max-width:620px;margin-inline:auto}
  .bh .split h2{max-width:12ch}
  .bh .split p{max-width:54ch}
  .bh .center{display:flex;flex-direction:column;gap:24px;text-align:center}
  .bh .center .eyebrow{justify-content:center}
  .bh .center>div:not(.stage3d):not(.count):not(.teasers){width:100%}
  .bh .wide{padding:0}
  .bh .wide img{max-height:320px}
  .bh .inside-still{gap:22px;text-align:left}
  .bh .explode{padding:14px}
  .bh .explode img{max-height:280px}
  .bh .parts{grid-template-columns:1fr;gap:14px}
  .bh .parts p{margin:0;width:100%;padding:14px 12px 4px}
  .bh .parts b{font-size:1.05rem}
  .bh .writing-frame{max-width:min(420px,100%);margin-inline:auto;max-height:none}
  .bh .count{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .bh .count>div{border:1px solid var(--line-soft);padding:16px 12px;text-align:center;background:#090909}
  .bh .count b{font-size:clamp(2.4rem,11vw,3.4rem)}
  .bh .count span{font-size:.62rem;margin-top:8px}
  .bh #prebook>.btn{width:100%}
  .bh .upcoming-band{padding-bottom:100px}
  .bh .teasers{display:flex;width:calc(100% + 44px);overflow-x:auto;scroll-snap-type:x mandatory;padding:0 22px 8px;gap:14px;scrollbar-width:none}
  .bh .teasers::-webkit-scrollbar{display:none}
  .bh .teasers>.stage3d{flex:0 0 82vw;scroll-snap-align:center}
  .bh article{min-height:300px;padding:28px 20px}
  .bh .marquee{padding:20px 0}
  .bh .marquee span{font-size:2rem;padding-inline:22px}
  .bh .splash-kicker,.bh .splash-caption{font-size:8px;letter-spacing:.2em}
  .bh .splash-stage{min-height:clamp(4.4rem,16vw,6.8rem)}
  .bh.splash strong{font-size:clamp(3rem,14vw,5.4rem)}
  .bh.splash strong.final{font-size:clamp(3.2rem,15vw,5.8rem)}
}
@media(max-width:380px){
  .bh section{padding-inline:18px}
  .bh .hero .stick{padding-inline:18px}
  .bh .btn{padding-inline:12px;font-size:.64rem;letter-spacing:.05em}
  .bh .count b{font-size:2.25rem}
}
@media(prefers-reduced-motion:reduce){
  .bh .marquee>div{animation:none}
  .bh .marquee{overflow-x:auto}
  .bh.splash::before,.bh .splash-rule i{animation:none}
}
`;