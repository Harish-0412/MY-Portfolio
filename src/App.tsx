import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m as motion,
  useReducedMotionConfig,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  Check,
  Copy,
  Download,
  Plus,
} from "lucide-react";
import knot from "./assets/knot.webp";
import portrait from "./assets/portrait.webp";
import DetailDialog, { type Detail } from "./components/DetailDialog";
import InteractiveGrid from "./components/InteractiveGrid";
import ProjectArtwork from "./components/ProjectArtwork";
import {
  achievements,
  capabilities,
  credentials,
  education,
  experience,
  identity,
  projects,
  type Credential,
  type Project,
} from "./data/portfolio";
import "./App.css";

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribeToMotionPreference(update: () => void) {
  motionPreference.addEventListener("change", update);
  return () => motionPreference.removeEventListener("change", update);
}

const navigation = [
  { label: "Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "About", id: "about" },
  { label: "Expertise", id: "expertise" },
  { label: "Recognition", id: "recognition" },
];

function RollingText({ children }: { children: string }) {
  return (
    <span className="rolling-text">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotionConfig();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 45px 0px" }}
      transition={{ duration: reduced ? 0 : 0.44, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ children, action }: { children: string; action?: ReactNode }) {
  return (
    <Reveal className="section-heading">
      <h2>{children}</h2>
      {action}
    </Reveal>
  );
}

function ResumeLink() {
  return (
    <a className="button button-outline resume-link" href={identity.resume} download="Harish-Karthikeyan-Resume.pdf">
      <RollingText>Résumé</RollingText>
      <Download size={17} />
    </a>
  );
}

function SocialLinks({ showGraduation = false }: { showGraduation?: boolean }) {
  return (
    <div className="socials">
      <a className="text-link" href={identity.github} target="_blank" rel="noopener noreferrer">
        GitHub <ArrowUpRight size={15} />
      </a>
      <a className="text-link" href={identity.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn <ArrowUpRight size={15} />
      </a>
      {showGraduation && <span className="graduation">Class of {education.graduationYear}</span>}
    </div>
  );
}

function Header({ menuOpen, onMenuChange }: { menuOpen: boolean; onMenuChange: (open: boolean) => void }) {
  const [active, setActive] = useState("");
  const [atEnd, setAtEnd] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const homeRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const current = atEnd ? "contact" : active;

  useEffect(() => {
    const sections = document.querySelectorAll("main > section[id], footer[id]");
    let observer: IntersectionObserver;
    function observeSections() {
      observer?.disconnect();
      const line = Math.round(window.innerHeight * 0.34);
      observer = new IntersectionObserver(entries => {
        const current = entries.find(entry => entry.isIntersecting);
        if (current) setActive(current.target.id);
      }, { rootMargin: `-${line}px 0px -${window.innerHeight - line - 1}px 0px` });
      sections.forEach(section => observer.observe(section));
    }
    observeSections();
    // The contact section can be too short to reach the navigation marker.
    const bottom = document.querySelector(".footer-bottom");
    const endObserver = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting));
    if (bottom) endObserver.observe(bottom);
    window.addEventListener("resize", observeSections);
    return () => {
      observer.disconnect();
      endObserver.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const links = menuRef.current?.querySelectorAll("a");
    const last = links?.[links.length - 1];
    const first = homeRef.current;
    const toggle = toggleRef.current;
    const desktop = window.matchMedia("(min-width: 880px)");
    const closeMenu = () => onMenuChange(false);
    function handleKeys(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenu();
      if (event.key !== "Tab") return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    links?.[0]?.focus({preventScroll:true});
    window.addEventListener("keydown", handleKeys);
    desktop.addEventListener("change", closeMenu);
    return () => {
      window.removeEventListener("keydown", handleKeys);
      desktop.removeEventListener("change", closeMenu);
      document.documentElement.style.overflow = previousOverflow;
      toggle?.focus({preventScroll:true});
    };
  }, [menuOpen, onMenuChange]);

  return (
    <>
      <a className="skip-link" href="#main" inert={menuOpen}>Skip to content</a>
      <header className="site-header">
        <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
        <div className="page-width header-inner">
          <a className="wordmark" href="#home" aria-label="HK. Harish Karthikeyan, back to home" ref={homeRef} onClick={() => onMenuChange(false)}>
            HK<span>.</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(item => (
              <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? "location" : undefined}>
                <RollingText>{item.label}</RollingText>
              </a>
            ))}
          </nav>
          <a className="button button-outline header-contact" href="#contact" aria-current={current === "contact" ? "location" : undefined} onClick={() => onMenuChange(false)}>
            <RollingText>Get in touch</RollingText>
            <ArrowUpRight size={17} />
          </a>
          <button
            ref={toggleRef}
            className="menu-toggle"
            onClick={() => onMenuChange(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <nav
        ref={menuRef}
        id="mobile-navigation"
        className="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!menuOpen}
      >
        {[...navigation, { label: "Contact", id: "contact" }].map(item => (
          <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? "location" : undefined} onClick={() => onMenuChange(false)}>
            {item.label}<ArrowUpRight />
          </a>
        ))}
        <a className="mobile-email" href={`mailto:${identity.email}`} onClick={() => onMenuChange(false)}>{identity.email}</a>
      </nav>
    </>
  );
}

function Hero() {
  const hero = useRef<HTMLElement>(null);
  const reduced = useReducedMotionConfig();
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 62]);
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 9]);
  const x = useSpring(0, { stiffness: 65, damping: 16 });
  const y = useSpring(0, { stiffness: 65, damping: 16 });
  useEffect(() => {
    if (reduced) {
      x.jump(0);
      y.jump(0);
    }
  }, [reduced, x, y]);
  return (
    <section
      ref={hero}
      className="hero"
      id="home"
      aria-labelledby="hero-name"
      onPointerMove={event => {
        if (reduced || event.pointerType !== "mouse") return;
        x.set((event.clientX / window.innerWidth - 0.5) * 32);
        y.set((event.clientY / window.innerHeight - 0.5) * 24);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      <div className="hero-grid" aria-hidden="true"><InteractiveGrid /></div>
      <div className="page-width hero-inner">
        <div className="hero-copy">
          <p className="hero-role meta"><Asterisk aria-hidden="true" size={26} strokeWidth={2.65} />{identity.role} <span>/</span> Applied AI</p>
          <h1 id="hero-name">
            {identity.name}<span>.</span>
          </h1>
          <p className="hero-intro">
            I build tools that let developers <strong>supervise AI agents</strong> from their phones and <strong>test each pull request</strong> in isolation.
          </p>
          <div className="hero-actions">
            <a className="button button-light view-work" href="#work">
              <RollingText>View work</RollingText> <ArrowDown size={18} />
            </a>
            <ResumeLink />
          </div>
          <SocialLinks showGraduation />
        </div>
        <motion.div className="hero-art" aria-hidden="true" style={reduced ? undefined : { y: drift, rotate: rotation }}>
          <motion.img
            src={knot}
            width={1254}
            height={1254}
            fetchPriority="high"
            alt=""
            draggable={false}
            style={reduced ? undefined : { x, y }}
          />
        </motion.div>
      </div>
    </section>
  );
}

function Work({ onOpen }: { onOpen: (project: Project) => void }) {
  return (
    <section className="section-shell page-width work-section" id="work" aria-label="Selected work">
      <div className="work-header">
        <SectionHeading action={
          <a className="text-link" href={identity.github} target="_blank" rel="noopener noreferrer">
            More on GitHub <ArrowUpRight size={16} />
          </a>
        }>Selected work</SectionHeading>
        <Reveal className="work-intro" delay={0.04}>
          <p>My top recognized works across developer tools, applied AI, and full-stack systems. Additional projects and experiments live on GitHub.</p>
        </Reveal>
      </div>
      <div className="projects">
        {projects.map((project, index) => (
          <Reveal className="project-entry" key={project.slug} delay={(index % 2) * 0.06}>
            <article id={project.slug} className="project-row">
              <div className="project-visual">
                <button
                  type="button"
                  className="project-card"
                  onClick={() => onOpen(project)}
                  aria-label={`View ${project.title} project`}
                  aria-haspopup="dialog"
                >
                  <span className="open-project"><ArrowUpRight size={24} /></span>
                </button>
                <ProjectArtwork project={project} />
              </div>
              <div className="project-name">
                <h3>{project.title}</h3>
                <span className="meta">{project.status}</span>
              </div>
              <p>{project.summary}</p>
              <div className="project-links">
                <button type="button" className="text-link case-link" onClick={() => onOpen(project)} aria-haspopup="dialog" aria-label={`Case study for ${project.title}`}>
                  Case study<ArrowRight size={16} />
                </button>
                {project.repositoryUrl && (
                  <a className="text-link" href={project.repositoryUrl} aria-label={`GitHub repository for ${project.title}`} target="_blank" rel="noopener noreferrer">
                    GitHub <ArrowUpRight size={15} />
                  </a>
                )}
                {project.live && (
                  <a className="text-link" href={project.live.url} aria-label={`${project.live.label} for ${project.title}`} target="_blank" rel="noopener noreferrer">
                    {project.live.label} <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="work-more" delay={0.06}>
        <p>These are only my most recognized builds—more projects, prototypes, and source code are available on GitHub.</p>
        <a className="button button-outline" href={identity.github} target="_blank" rel="noopener noreferrer">
          <RollingText>Explore GitHub</RollingText>
          <ArrowUpRight size={17} />
        </a>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-shell page-width" id="experience" aria-label="Experience and education">
      <SectionHeading>Experience</SectionHeading>
      <div className="timeline">
        {experience.map(job => (
          <Reveal className="timeline-row" key={job.organization}>
            <span className="meta">{job.dates}</span>
            <div>
              <h3>{job.role}</h3>
              <p className="organization">{job.organization}</p>
            </div>
            <p>{job.description}</p>
          </Reveal>
        ))}
        <Reveal className="timeline-row education">
          <div className="meta">Education</div>
          <div>
            <h3>{education.degree}</h3>
            <p className="organization">{education.specialization}</p>
          </div>
          <div className="school">
            <p>{education.school}</p>
            <p>Expected {education.graduationMonth} {education.graduationYear}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-shell page-width about-layout" aria-label="About Harish">
      <Reveal className="portrait-wrap">
        <picture>
          <source type="image/webp" srcSet={portrait}/>
          <img src={identity.avatar} alt="Harish Karthikeyan at a sunlit window" width={1536} height={1024} loading="lazy" decoding="async" />
        </picture>
      </Reveal>
      <Reveal className="about-copy" delay={0.06}>
        <h2>About me</h2>
        <p className="about-lead">I’m Harish Karthikeyan, a computer science student driven by curiosity, discipline, and a deep passion for building software that matters.</p>
        <p>Technology has never felt like just a career path to me—it’s a craft I genuinely love showing up for. Whether I’m unpacking how complex systems behave beneath the surface or exploring how artificial intelligence makes sense of messy real-world problems, I’m energized by turning difficult ideas into clear, reliable, and meaningful software.</p>
        <p>I believe in earning mastery through hard work: studying deeply, experimenting relentlessly, staying patient when something breaks, and pushing past the first working draft until every detail feels solid. Every challenge, setback, and new concept is fuel to keep growing sharper as an engineer.</p>
        <a className="text-link" href={identity.resume} target="_blank" rel="noopener noreferrer">
          View résumé <ArrowUpRight size={17} />
        </a>
      </Reveal>
    </section>
  );
}

function Expertise() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section className="section-shell page-width" id="expertise" aria-label="Technical expertise">
      <SectionHeading>Expertise</SectionHeading>
      {capabilities.map(capability => (
        <Reveal className="capability-row" key={capability.id}>
          <h3>
            <button
              className="capability-toggle"
              aria-expanded={active === capability.id}
              aria-controls={`skills-${capability.id}`}
              onClick={() => setActive(active === capability.id ? null : capability.id)}
            >
              <span>{capability.title}</span>
              <span className="capability-summary">{capability.description}</span>
              <Plus aria-hidden="true" size={24}/>
            </button>
          </h3>
          <div className="capability-skills" id={`skills-${capability.id}`} inert={active !== capability.id}>
            <div><div className="tags">
              {capability.skills.map(skill => <span key={skill}>{skill}</span>)}
            </div></div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function Recognition({ onOpen }: { onOpen: (credential: Credential) => void }) {
  return (
    <section className="section-shell page-width" id="recognition" aria-label="Achievements and certifications">
      <SectionHeading>Recognition</SectionHeading>
      <div className="recognition-layout">
        <div>
          <h3 className="meta">Achievements</h3>
          {achievements.map(achievement => (
            <Reveal className="achievement-row" key={achievement.title}>
              <div>
                <h4>{achievement.title}</h4>
                <p>{achievement.description}</p>
              </div>
              <span>{achievement.rank}</span>
            </Reveal>
          ))}
        </div>
        <div id="certifications">
          <h3 className="meta">Certifications</h3>
          {credentials.map(credential => (
            <Reveal key={credential.id}>
              <button
                className="credential-row"
                onClick={() => onOpen(credential)}
                aria-haspopup="dialog"
              >
                <span>
                  <small>{credential.provider}</small>
                  <span>{credential.title}</span>
                </span>
                <ArrowUpRight size={20} />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ menuOpen }: { menuOpen: boolean }) {
  const [copyStatus, setCopyStatus] = useState<"copied" | "failed">();
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  async function copyEmail() {
    window.clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopyStatus("copied");
      copyTimer.current = window.setTimeout(() => setCopyStatus(undefined), 2300);
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <footer id="contact" className="contact-section" inert={menuOpen}>
      <div className="page-width">
        <Reveal className="contact-layout">
          <h2>Get in touch<span>.</span></h2>
          <div className="email-line">
            <a href={`mailto:${identity.email}`}>{identity.email}</a>
            <button className="copy-button" onClick={copyEmail} aria-label="Copy email address">
              {copyStatus === "copied" ? <Check size={19} /> : <Copy size={19} />}
            </button>
            <span className="copy-status" role="status">
              {copyStatus === "copied" ? "Email copied" : copyStatus === "failed" ? "Select the email address to copy it." : ""}
            </span>
          </div>
        </Reveal>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {identity.name}</span>
          <SocialLinks />
          <a className="text-link" href="#home">Back to top <ArrowUp size={16}/></a>
        </div>
      </div>
    </footer>
  );
}

function detailFromHash(): Detail | undefined {
  const project = projects.find(item => window.location.hash === `#project/${item.slug}`);
  if (project) return { kind: "project", project };
  const credential = credentials.find(item => window.location.hash === `#certification/${item.id}`);
  if (credential) return { kind: "credential", credential };
  return undefined;
}

export default function App() {
  const reduced = useSyncExternalStore(subscribeToMotionPreference, () => motionPreference.matches);
  const [menuOpen, setMenuOpen] = useState(false);
  const [detail, setDetail] = useState(detailFromHash);
  const returnSection = useRef<string | null>(null);

  useLayoutEffect(() => {
    // React mounts the sections after the browser's initial fragment lookup.
    const hash = window.location.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    target.scrollIntoView({ behavior: "instant" });
    let mounted = true;
    document.fonts.ready.then(() => {
      if (mounted && window.location.hash === hash) target.scrollIntoView({ behavior: "instant" });
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const sync = () => {
      setMenuOpen(false);
      setDetail(detailFromHash());
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function openDetail(next: Detail) {
    const hash = next.kind === "project" ? `#project/${next.project.slug}` : `#certification/${next.credential.id}`;
    returnSection.current = null;
    if (detail) {
      // Following projects keeps Back connected to the original portfolio card.
      window.history.replaceState(window.history.state, "", hash);
    } else {
      window.history.pushState({ portfolioDetail: true }, "", hash);
    }
    setDetail(next);
  }

  function closeDetail() {
    if (!detail) return;
    if (window.history.state?.portfolioDetail) {
      window.history.back();
      return;
    }
    returnSection.current = detail.kind === "project" ? "work" : "recognition";
    window.history.replaceState(null, "", `#${returnSection.current}`);
    setDetail(undefined);
  }

  function openProject(project: Project) {
    openDetail({ kind: "project", project });
  }

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion={reduced ? "always" : "never"}>
      <Header menuOpen={menuOpen} onMenuChange={setMenuOpen} />
      <main id="main" inert={menuOpen}>
        <Hero />
        <Work onOpen={openProject} />
        <Experience />
        <About />
        <Expertise />
        <Recognition onOpen={credential => openDetail({kind: "credential", credential})} />
      </main>
      <Contact menuOpen={menuOpen} />
      <AnimatePresence onExitComplete={() => {
        if (!returnSection.current) return;
        document.getElementById(returnSection.current)?.scrollIntoView({ behavior: "instant" });
        returnSection.current = null;
      }}>
        {detail && <DetailDialog key="detail" detail={detail} onClose={closeDetail} onNext={openProject} />}
      </AnimatePresence>
    </MotionConfig>
    </LazyMotion>
  );
}
