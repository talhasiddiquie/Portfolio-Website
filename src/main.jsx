import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Layers3, Database, CreditCard, Globe2, Zap, CheckCircle2, Sun, Moon, Copy, ExternalLink, Filter, ChevronUp, Sparkles } from 'lucide-react';
import './styles.css';

const projects = [
  { number: '01', type: 'FINTECH · PAYMENT GATEWAY', title: 'Payment Gateway Integrations', description: 'Backend payment workflows involving API authentication, payment initiation, transaction status checks, callback handling, logging and third-party gateway integrations. Focused on reliable payment experiences and operational visibility.', stack: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Webhooks'], outcome: 'Payment lifecycle and integration engineering' },
  { number: '02', type: 'BUSINESS · BACKOFFICE', title: 'Backoffice & Operations Portal', description: 'Administrative interfaces for business operations, including data tables, filters, reporting views, transaction monitoring, API-driven workflows and reusable frontend components.', stack: ['React', 'Next.js', 'JavaScript', 'REST APIs', 'Charts'], outcome: 'Streamlined day-to-day operational workflows' },
  { number: '03', type: 'MARKETPLACE · WEB APPLICATION', title: 'Marketplace Platform', description: 'Full-stack marketplace functionality with database-driven listings, user and admin workflows, backend business logic, frontend pages and API-connected features.', stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'JavaScript'], outcome: 'Connected marketplace and management workflows' },
  { number: '04', type: 'WORDPRESS · PAYMENT PLUGINS', title: 'WordPress Payment Plugins', description: 'Custom WordPress integrations for payment services and donation or commerce workflows, including plugin configuration, API communication, checkout flows and payment response handling.', stack: ['WordPress', 'PHP', 'WooCommerce', 'GiveWP', 'REST APIs'], outcome: 'Payment capabilities integrated into WordPress sites' },
];
const services = [
  { icon: <Layers3 />, title: 'Full-Stack Applications', text: 'Business platforms, SaaS products and custom web applications from database to interface.' },
  { icon: <Code2 />, title: 'Frontend Development', text: 'Responsive, accessible interfaces with React, Next.js and modern JavaScript.' },
  { icon: <Database />, title: 'Backend & APIs', text: 'Laravel and Node.js backends, REST APIs, database design and integrations.' },
  { icon: <CreditCard />, title: 'Payments & WordPress', text: 'Payment gateway integrations, WooCommerce extensions and custom WordPress plugins.' },
];
const skills = ['Laravel', 'PHP', 'React.js', 'Next.js', 'Node.js', 'Express.js', 'WordPress', 'WooCommerce', 'GiveWP', 'MySQL', 'REST APIs', 'Webhooks', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Material UI', 'Redux', 'Axios', 'JWT', 'Chart.js', 'Git'];
const experience = [
  { company: 'PayPro — Digitizing Pakistan', role: 'Full Stack Developer', period: '2022 — Present', details: 'Working on payment gateway and marketplace products, Laravel APIs, React / Next.js frontends, WordPress payment integrations, transaction workflows, callback handling, reporting and backoffice functionality.' },
  { company: 'Dixiples', role: 'Full Stack Developer', period: '2021 — 2022', details: 'Developed and maintained frontend and backend features for web applications, connected REST APIs, worked with relational data and supported responsive user experiences.' },
  { company: 'The Techlimited', role: 'Full Stack Developer', period: '2020 — 2021', details: 'Contributed to web application development across frontend interfaces and backend functionality, including implementation of features, bug fixing and ongoing application support.' },
];
const education = [
  { qualification: 'Bachelor of Science in Computer Science', institution: 'Iqra University', period: '2015 — 2019' },
  { qualification: 'Intermediate', institution: 'Govt. Degree Boys College, Gulistan-e-Jauhar', period: '2012 — 2014' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightMode, setLightMode] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const filters = ['All', 'Laravel', 'React / Next.js', 'WordPress'];
  const filteredProjects = useMemo(() => projects.filter((p) => activeFilter === 'All' || (activeFilter === 'Laravel' && p.stack.some(x => ['Laravel','PHP','MySQL'].includes(x))) || (activeFilter === 'React / Next.js' && p.stack.some(x => ['React','Next.js'].includes(x))) || (activeFilter === 'WordPress' && p.stack.includes('WordPress'))), [activeFilter]);
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 500);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const email = 'talhasiddiquie10@gmail.com';
  const phone = '+92 347 2009245';
  const linkedIn = 'https://www.linkedin.com/in/talhasiddiqui10';
  const github = 'https://github.com/talhasiddiquie';
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { window.location.href = `mailto:${email}`; } };
  return <div className={lightMode ? 'app light-mode' : 'app'}>
    <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}/>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><img className="brand-logo" src="/logo-ts.png" alt="TS logo"/><span>talha<span className="brand-dot">.</span><small className="brand-subtitle">FULL STACK DEVELOPER</small></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        {[['About','#about'],['Experience','#experience'],['Services','#services'],['Work','#work'],['Contact','#contact']].map(([label,href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <button className="theme-toggle" onClick={() => setLightMode(!lightMode)} aria-label="Toggle color theme">{lightMode ? <Moon size={16}/> : <Sun size={16}/>}</button>
        <a className="nav-cta" href={`mailto:${email}`}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main id="home">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS</div>
          <h1>I build digital<br/><span className="gradient-text">experiences</span> that<br/>move business forward.</h1>
          <p className="hero-description">I'm Muhammad Talha Siddiqui, a Full Stack Developer with 5+ years of experience building reliable web applications, APIs, dashboards and payment integrations.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="button button-quiet" href="/cv.pdf" target="_blank" rel="noreferrer"><ArrowUpRight size={16}/> View CV</a><a className="button button-quiet" href={`mailto:${email}`}><Mail size={16}/> Get in touch</a></div>
          <div className="hero-meta"><span><strong>Full Stack</strong> Development</span><i/> <span><strong>Remote</strong> Worldwide</span><i/> <span><strong>Web</strong> Applications</span></div>
        </div>
        <div className="hero-art reveal" aria-label="Decorative code illustration">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="code-card"><div className="code-top"><div className="window-dots"><b/><b/><b/></div><span>developer.js</span><span className="code-live">● LIVE</span></div><div className="code-body"><div><em>01</em><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div><div><em>02</em>&nbsp;&nbsp; name: <span className="code-green">'Talha'</span>,</div><div><em>03</em>&nbsp;&nbsp; role: <span className="code-green">'Full Stack'</span>,</div><div><em>04</em>&nbsp;&nbsp; stack: [</div><div><em>05</em>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'Laravel'</span>, <span className="code-green">'React'</span>,</div><div><em>06</em>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'Next.js'</span>, <span className="code-green">'Node.js'</span></div><div><em>07</em>&nbsp;&nbsp; ],</div><div><em>08</em>&nbsp;&nbsp; focus: <span className="code-green">'Building useful things'</span></div><div><em>09</em>{'}'};</div><div className="code-cursor">▍</div></div></div>
          <div className="float-chip chip-one"><Code2 size={16}/> Clean code</div><div className="float-chip chip-two"><Zap size={16}/> Built to scale</div>
          <div className="hero-orb"><img src="/logo-ts.png" alt="Talha Siddiqui TS monogram"/></div>
        </div>
      </section>

      <section className="tech-strip"><div className="section-wrap tech-inner"><span>TOOLS I WORK WITH</span>{['Laravel','React','Next.js','Node.js','WordPress','MySQL'].map(x=><b key={x}>{x}</b>)}</div></section>

      <section className="section section-wrap reveal" id="about">
        <div className="section-label">01 / ABOUT</div><div className="about-grid"><h2>Engineering ideas<br/>into <span className="gradient-text">real products.</span></h2><div className="about-copy"><p>I'm a React-focused Full Stack Developer with 5+ years of professional experience using React.js, Next.js, JavaScript, Laravel and REST APIs. I build responsive user interfaces, integrate backend services, optimize application performance and support deployment.</p><p>My work spans fintech and payment workflows, business dashboards, APIs, WordPress plugins and database-driven web applications. I have worked with payment gateway integrations, transaction status checks, callbacks, marketplace functionality and backoffice portals. I enjoy collaborating with founders, teams and agencies that need a dependable development partner.</p><a className="text-link" href="#contact">Have a project in mind? <ArrowUpRight size={16}/></a></div></div>
      </section>

      <section className="section section-wrap reveal" id="experience">
        <div className="section-heading"><div><div className="section-label">02 / EXPERIENCE & EDUCATION</div><h2>My professional <span className="gradient-text">journey.</span></h2></div><p>More than five years building and supporting web products across fintech, business applications and custom software.</p></div>
        <div className="resume-grid">
          <div className="resume-column"><h3 className="resume-heading">Work experience</h3>{experience.map((item) => <article className="timeline-item" key={item.company}><div className="timeline-top"><div><h4>{item.role}</h4><strong>{item.company}</strong></div><span>{item.period}</span></div><p>{item.details}</p></article>)}</div>
          <div className="resume-column"><h3 className="resume-heading">Education</h3>{education.map((item) => <article className="timeline-item education-item" key={item.institution}><div className="timeline-top"><div><h4>{item.qualification}</h4><strong>{item.institution}</strong></div><span>{item.period}</span></div></article>)}<div className="resume-download"><p>Want the concise version of my background?</p><a className="button button-primary" href="/cv.pdf" target="_blank" rel="noreferrer">View / Download CV <ArrowUpRight size={16}/></a></div></div>
        </div>
      </section>

      <section className="section section-wrap reveal" id="services"><div className="section-heading"><div><div className="section-label">03 / SERVICES</div><h2>How I can <span className="gradient-text">help.</span></h2></div><p>Flexible development support for teams that want to build, improve or grow their digital products.</p></div><div className="service-grid">{services.map((s,i)=><article className="service-card" key={s.title}><div className="service-icon">{s.icon}</div><span className="card-index">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></section>

      <section className="section section-wrap reveal" id="work"><div className="section-heading"><div><div className="section-label">04 / SELECTED WORK</div><h2>Projects & <span className="gradient-text">case studies.</span></h2></div><p>A selection of solution areas that reflect the kind of problems I work on. Detailed public case studies can be added as approvals allow.</p></div><div className="project-filters" aria-label="Filter projects">{filters.map(f=><button key={f} className={activeFilter===f?'filter-chip active':'filter-chip'} onClick={()=>setActiveFilter(f)}><Filter size={13}/>{f}</button>)}</div><div className="project-grid">{filteredProjects.map(p=><button type="button" className="project-card project-card-button" key={p.number} onClick={()=>setSelectedProject(p)} aria-label={`View details for ${p.title}`}><div className="project-visual"><div className="project-visual-top"><span>{p.type}</span><span>{p.number}</span></div><div className="visual-window"><div className="visual-bar"><i/><i/><i/></div><div className="visual-content"><div className="visual-sidebar"><b/><b/><b/><b/></div><div className="visual-main"><div className="visual-title"/><div className="visual-stats"><i/><i/><i/></div><div className="visual-chart"><span/><span/><span/><span/><span/><span/><span/></div></div></div></div><div className="visual-glow"/></div><div className="project-info"><div className="project-title-row"><h3>{p.title}</h3><span className="project-arrow"><ArrowUpRight size={18}/></span></div><p>{p.description}</p><div className="project-outcome"><CheckCircle2 size={14}/>{p.outcome}</div><div className="tag-list">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div></button>)}</div><p className="disclaimer">Project descriptions are presented as portfolio summaries. Replace or remove any item that does not accurately represent work you personally completed and are permitted to disclose.</p></section>

      <section className="section section-wrap skills-section reveal"><div className="section-label">05 / TOOLKIT</div><div className="skills-grid"><div><h2>The right tools<br/>for the <span className="gradient-text">job.</span></h2><p>I choose technologies based on the product's needs, not just trends.</p></div><div className="skill-cloud">{skills.map(s=><span key={s}>{s}</span>)}</div></div></section>

      <section className="contact-section reveal" id="contact"><div className="section-wrap contact-inner"><div className="section-label">06 / LET'S CONNECT</div><h2>Have a good idea?<br/><span className="gradient-text">Let's build it.</span></h2><p>Tell me what you're working on. I’m open to freelance projects, remote collaborations and conversations with teams looking for full-stack development support.</p><a className="button button-primary contact-button" href={`mailto:${email}?subject=Let's%20discuss%20a%20project`}>Start a conversation <ArrowUpRight size={17}/></a><div className="contact-links"><button type="button" className="copy-email" onClick={copyEmail}><Mail size={15}/>{copied ? 'Email copied!' : email}<Copy size={13}/></button><a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a><a href={linkedIn} target="_blank" rel="noreferrer"><Linkedin size={15}/>LinkedIn</a><a href={github} target="_blank" rel="noreferrer"><Github size={15}/>GitHub</a></div><div className="contact-note"><span className="status-dot"/> Karachi, Pakistan · Available for international remote projects</div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><img className="brand-logo footer-logo" src="/logo-ts.png" alt="TS logo"/><span>talha<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} Talha Siddiqui. Built with care.</span><div className="socials"><a href={`mailto:${email}`} aria-label="Email"><Mail/></a><a href={linkedIn} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a></div></footer>
    {selectedProject && <div className="modal-backdrop" role="presentation" onMouseDown={(e)=>{if(e.target===e.currentTarget)setSelectedProject(null);}}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={()=>setSelectedProject(null)} aria-label="Close project details"><X/></button><div className="section-label">{selectedProject.type}</div><h2 id="modal-title">{selectedProject.title}</h2><p>{selectedProject.description}</p><div className="modal-outcome"><CheckCircle2 size={17}/>{selectedProject.outcome}</div><h3>Technology stack</h3><div className="tag-list">{selectedProject.stack.map(t=><span key={t}>{t}</span>)}</div><a className="button button-primary modal-cta" href={`mailto:${email}?subject=${encodeURIComponent(`Project enquiry: ${selectedProject.title}`)}`}>Discuss a similar project <ArrowUpRight size={16}/></a></section></div>}
    {showTop && <button className="back-to-top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top"><ChevronUp/></button>}
    <div className="floating-availability"><span className="status-dot"/> Available for freelance work</div>
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
