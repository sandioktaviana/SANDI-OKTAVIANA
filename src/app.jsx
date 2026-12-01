import React, { useState, useEffect, useRef, useContext, createContext } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring, useMotionValueEvent, useAnimationFrame, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ArrowRight, Play, X, Menu, Mail, Phone, MapPin, Instagram, Linkedin, Youtube, Download, Pause, Search, Plus, Minus, ChevronLeft, ChevronRight, ExternalLink, GraduationCap, BookOpen, Globe, Atom, Mic, PenTool } from 'lucide-react';
import archive from './data/projects.json';
import brands from './data/brands.json';
import './styles.css';

const MotionContext = createContext(true);
const EASE = [0.22, 1, 0.36, 1];
const categories = ['Semua', 'VFX', 'Film', '3D', 'Commercial', 'Photography', 'Visual', 'Manipulation', 'Websites'];
const featured = ['wgGEoeSLR3g', '4iOvfP2j-qo', 'CYBERPUNK ENVIRONMENT'].map(key => archive.find(p => p.media === key || p.title === key)).filter(Boolean);
const experiences = [
  { date: 'SAAT INI', title: 'Mahasiswa', place: 'Institut Teknologi Sains Bandung', text: 'Menempuh pendidikan tinggi sebagai mahasiswa aktif di Institut Teknologi Sains Bandung serta meraih Medali Emas bidang Bahasa Indonesia pada Indonesian Science Competition (ISC) 2026.' },
  { date: '2025 · 1 TAHUN', title: 'Guru Pengajar (Pengabdian)', place: 'Pondok Pesantren Etihad', text: 'Menjalankan pengabdian sebagai guru pengajar di Pondok Pesantren Etihad selama satu tahun penuh pada tahun 2025.' },
];
const certificates = [
  {
    title: 'Piagam Medali Emas — Bahasa Indonesia',
    year: '2026',
    subtitle: 'Indonesian Science Competition (ISC) · Predikat A+',
    image: './Asset/img/SERTIFIKAT/piagam-bahasa-indonesia-isc-2026.jpg',
    pdf: './assets/aistudio/piag_Bahasa_Indonesia_-_ISC_2026_8d8b148e.pdf',
    description: 'Piagam Penghargaan Peraih Medali Emas (Predikat A+) bidang Bahasa Indonesia jenjang Perguruan Tinggi pada Indonesian Science Competition (ISC) 2026 oleh Pusat Kejuaraan Sains Nasional (puskanas.id), Yogyakarta, 29 September 2026. No: 3108066/BHM-PUSKANAS/ISC/P/IX/2026.',
  },
  {
    title: 'Sertifikat Peserta Aktif — Bahasa Indonesia',
    year: '2026',
    subtitle: 'Indonesian Science Competition (ISC) · Puskanas.id',
    image: './Asset/img/SERTIFIKAT/sertifikat-bahasa-indonesia-isc-2026.jpg',
    pdf: './assets/aistudio/cert_Bahasa_Indonesia_-_ISC_2026_10fcec73.pdf',
    description: 'Sertifikat Peserta Aktif bidang Bahasa Indonesia jenjang Perguruan Tinggi pada Indonesian Science Competition (ISC) 2026 oleh Pusat Kejuaraan Sains Nasional (puskanas.id), Yogyakarta, 29 September 2026. No: 3108066/BHM-PUSKANAS/ISC/S/IX/2026.',
  },
  {
    title: 'Sertifikat Peserta Aktif — Bahasa Inggris',
    year: '2026',
    subtitle: 'Indonesian Science Competition (ISC) · Puskanas.id',
    image: './Asset/img/SERTIFIKAT/sertifikat-bahasa-inggris-isc-2026.jpg',
    pdf: './assets/aistudio/cert_Bahasa_Inggris_-_ISC_2026_1084bc73.pdf',
    description: 'Sertifikat Peserta Aktif bidang Bahasa Inggris jenjang Perguruan Tinggi pada Indonesian Science Competition (ISC) 2026 oleh Pusat Kejuaraan Sains Nasional (puskanas.id), Yogyakarta, 29 September 2026. No: 3108067/BHM-PUSKANAS/ISC/S/IX/2026.',
  },
];
const awards = [
  {
    year: '2026',
    title: 'Peraih Medali Emas — Bahasa Indonesia (Predikat A+)',
    event: 'Piagam Penghargaan · Indonesian Science Competition (ISC) · Perguruan Tinggi',
    cert: certificates[0],
  },
  {
    year: '2026',
    title: 'Sertifikat Peserta Aktif — Bahasa Indonesia',
    event: 'Indonesian Science Competition (ISC) · Pusat Kejuaraan Sains Nasional · Perguruan Tinggi',
    cert: certificates[1],
  },
  {
    year: '2026',
    title: 'Sertifikat Peserta Aktif — Bahasa Inggris',
    event: 'Indonesian Science Competition (ISC) · Pusat Kejuaraan Sains Nasional · Perguruan Tinggi',
    cert: certificates[2],
  },
];

function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const enabled = useContext(MotionContext);
  const Component = motion[as];
  return <Component className={className} initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.12 }} transition={{ duration: enabled ? 0.75 : 0, delay, ease: EASE }}>{children}</Component>;
}

function MediaImage({ src, alt, className = '', priority = false, ...props }) {
  const [state, setState] = useState('loading');
  const imgRef = useRef(null);
  useEffect(() => {
    const img = imgRef.current;
    // Cached images can finish before React attaches onLoad.
    setState(img?.complete ? (img.naturalWidth ? 'loaded' : 'error') : 'loading');
  }, [src]);
  return <span className={`media-image ${state} ${className}`}>
    {state === 'error' && <span className="image-fallback"><span className="display">S.</span><span>Pratinjau tidak tersedia</span></span>}
    <img ref={imgRef} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} width="960" height="600" onLoad={() => setState('loaded')} onError={e => {
      if (e.currentTarget.src.includes('maxresdefault.jpg')) e.currentTarget.src = e.currentTarget.src.replace('maxresdefault.jpg', 'hqdefault.jpg');
      else setState('error');
    }} {...props} />
  </span>;
}

function Magnetic({ children, className = '', ...props }) {
  const enabled = useContext(MotionContext);
  const x = useSpring(0, { stiffness: 220, damping: 20 });
  const y = useSpring(0, { stiffness: 220, damping: 20 });
  return <motion.a className={className} style={{ x, y }} onPointerMove={e => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.12); y.set((e.clientY - r.top - r.height / 2) * 0.2);
  }} onPointerLeave={() => { x.set(0); y.set(0); }} {...props}>{children}</motion.a>;
}

function Header({ enabled, onToggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, []);
  return <header className="site-header">
    <a className="wordmark" href="#home" aria-label="Sandi Oktaviana, beranda">SANDI<span>®</span></a>
    <nav className="desktop-nav" aria-label="Navigasi utama">{[['portfolio', 'Karya'], ['awards', 'Piagam'], ['about', 'Tentang'], ['experience', 'Perjalanan'], ['contact', 'Kontak']].map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{label}</a>)}</nav>
    <div className="header-actions"><button className="motion-toggle" onClick={onToggle} aria-label={enabled ? 'Jeda animasi' : 'Aktifkan animasi'} aria-pressed={!enabled}>{enabled ? <Pause size={13} /> : <Play size={13} />}<span>Motion {enabled ? 'on' : 'off'}</span></button><a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={16} /></a><button className="menu-toggle icon-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Tutup menu' : 'Buka menu'}>{open ? <X /> : <Menu />}</button></div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Navigasi mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{[['home', 'Beranda'], ['portfolio', 'Karya'], ['awards', 'Piagam'], ['about', 'Tentang'], ['experience', 'Perjalanan'], ['contact', 'Kontak']].map(([id, label], i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}<ArrowUpRight size={18} /></a>)}</motion.nav>}</AnimatePresence>
  </header>;
}

function Hero({ onProject }) {
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  return <section id="home" className="hero" ref={ref}>
    <div className="hero-top"><span>SANDI OKTAVIANA <br/><span className="muted">MAHASISWA INSTITUT TEKNOLOGI SAINS BANDUNG</span></span><span className="availability"><motion.i animate={enabled ? { scale: [1, 1.55, 1], opacity: [1, 0.45, 1] } : {}} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />BASED IN BEKASI, INDONESIA</span></div>
    <motion.div className="hero-title display" aria-hidden="true" style={enabled ? { y: titleY } : {}} initial={enabled ? { clipPath: 'inset(0 0 100% 0)' } : false} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.4, ease: EASE }}>PORTFOLIO</motion.div>
    <motion.div className="hero-portrait" style={enabled ? { y: portraitY, scale: portraitScale } : {}} initial={enabled ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}><motion.img src="./Asset/img/sandi-portrait.png" alt="Potret Sandi Oktaviana mengenakan jas biru tua, kemeja putih, dan dasi hitam" width="1024" height="1536" fetchPriority="high" animate={enabled ? { y: [0, -8, 0] } : {}} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} /></motion.div>
    <motion.div className="hero-intro" style={enabled ? { y: copyY } : {}} initial={enabled ? { opacity: 0, x: -35 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: EASE }}>
      <p className="handwriting">Hello, I’m</p><h1 className="display">SANDI<span>.</span></h1><p className="hero-role">MAHASISWA <br />ITSB BANDUNG</p><p className="hero-description">Mahasiswa Institut Teknologi Sains Bandung asal Cikarang Selatan, berdomisili di Bekasi. Alumni Pondok Pesantren IIBS El-Azam yang telah menyelesaikan pengabdian sebagai guru pengajar di Pondok Pesantren Etihad.</p>
      <Magnetic href="#portfolio" className="primary-link">Lihat karya <ArrowDown size={17}/></Magnetic>
      <span className="hero-location"><MapPin size={12} /> CIKARANG SELATAN, INDONESIA</span>
    </motion.div>
    <motion.div className="hero-side" initial={enabled ? { opacity: 0, x: 30 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.55, ease: EASE }}>
      <div className="hero-manifesto"><motion.span className="crosshair" aria-hidden="true" animate={enabled ? { rotate: 360 } : {}} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}>✳</motion.span><p>Every step. <br />A meaningful story.</p></div>
      <div className="hero-stats"><div><span className="display">2025</span><p>PENGABDIAN GURU <br/>PONPES ETIHAD</p></div><div><span className="display">1 <span>THN</span></span><p>PENGAJAR <br/>PENGABDIAN</p></div><div className="hero-award-stat"><span className="display">3</span><a href="#awards" aria-label="Lihat piagam dan sertifikat Sandi">PIAGAM &amp; <br/>SERTIFIKAT<ArrowUpRight size={12}/></a></div></div>
    </motion.div>
    <div className="hero-bottom"><button className="reel-button" onClick={() => featured[0] && onProject(featured[0])} disabled={!featured[0]}><span className="play-circle"><Play size={12} fill="currentColor" /></span>PLAY SHOWREEL<span className="muted">{featured[0] ? 'VFX / CGI' : 'BELUM ADA KARYA'}</span></button><span className="hero-scroll">SCROLL TO DISCOVER <motion.span style={{ display: 'inline-flex' }} animate={enabled ? { y: [0, 4, 0] } : {}} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}><ArrowDown size={13}/></motion.span></span><span className="edition">BEKASI, INDONESIA</span></div>
  </section>;
}

function ProjectCard({ project, index, onOpen }) {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const video = ['youtube', 'drive'].includes(project.type);
  return <motion.article ref={ref} className="project-card" layout initial={enabled ? { opacity: 0, y: 20 } : false} animate={{ opacity: 1, y: 0 }} exit={enabled ? { opacity: 0, y: -8, scale: 0.96 } : { opacity: 0 }} transition={{ duration: enabled ? 0.38 : 0, delay: enabled ? Math.min(index % 3, 2) * 0.05 : 0, ease: EASE }}>
    <button className="project-open" onClick={() => onOpen(project)} aria-label={`Lihat ${project.title}`}><motion.div className="project-picture" style={enabled ? { y } : {}}><MediaImage src={project.image} alt={project.title}/></motion.div><span className="project-type">{project.type === 'render' ? '3D BREAKDOWN' : video ? 'FILM / VIDEO' : project.type === 'website' ? 'WEBSITE' : 'STILL / IMAGE'}</span><span className="project-hover">{video ? <Play fill="currentColor" size={18}/> : <ArrowUpRight size={22}/>}</span><span className="project-frame" aria-hidden="true" /></button>
    <button className="project-caption" onClick={() => onOpen(project)}><span className="project-number display">{String(index + 1).padStart(2, '0')}</span><span><h3>{project.title}</h3><span className="project-category">{project.category}{project.year ? ` / ${project.year}` : ''}</span></span><ArrowUpRight size={20}/></button>
  </motion.article>;
}

function BrandStrip() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const loopWidth = useRef(0);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    if (!ref.current || showAll) return;
    const update = () => { loopWidth.current = ref.current?.querySelector('.brand-set')?.getBoundingClientRect().width || 0; };
    const observer = new ResizeObserver(update);
    observer.observe(ref.current); update();
    return () => observer.disconnect();
  }, [showAll]);
  useAnimationFrame((time, delta) => {
    if (!enabled || paused || interacting || !inView || showAll || !ref.current || !loopWidth.current) return;
    const el = ref.current;
    el.scrollLeft += Math.min(delta, 40) * 0.038;
    if (el.scrollLeft >= loopWidth.current) el.scrollLeft -= loopWidth.current;
  });
  const move = direction => { setPaused(true); ref.current?.scrollBy({ left: direction * ref.current.clientWidth * .7, behavior: enabled ? 'smooth' : 'instant' }); };
  return <Reveal className="brand-section"><div className="brand-heading"><p>BEEN PART OF<br/><strong>THE BIGGER PICTURE.</strong></p><div><button className="brand-all" onClick={() => setShowAll(v => !v)} aria-expanded={showAll} aria-controls="brand-collection">{showAll ? 'TAMPILKAN DERET' : `LIHAT SEMUA (${brands.length})`}{showAll ? <Minus size={14}/> : <Plus size={14}/>}</button>{!showAll && <><button className="icon-button brand-pause" aria-label={paused ? 'Putar animasi logo' : 'Jeda animasi logo'} aria-pressed={paused} onClick={() => setPaused(v => !v)}>{paused ? <Play size={13}/> : <Pause size={13}/>}</button><button className="icon-button" onClick={() => move(-1)} aria-label="Logo sebelumnya"><ChevronLeft size={17}/></button><button className="icon-button" onClick={() => move(1)} aria-label="Logo selanjutnya"><ChevronRight size={17}/></button></>}</div></div><div id="brand-collection" className={showAll ? 'brand-full-grid' : 'brand-viewport'} ref={ref} onPointerEnter={e => { if(e.pointerType==='mouse') setInteracting(true); }} onPointerLeave={() => setInteracting(false)} onPointerDown={() => setPaused(true)} onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }} tabIndex={showAll ? undefined : 0} role={showAll ? 'list' : 'region'} aria-label="Logo brand dan institusi, geser untuk melihat semuanya">
      {showAll ? brands.map(b => <div className="brand-logo" key={b.file} role="listitem"><img src={`./Asset/svg/brand/${b.file}`} alt={b.name} title={b.name} width="150" height="60" loading="lazy"/><span>{b.name}</span></div>) : <div className="brand-rail">{[0,1].map(copy => <div className="brand-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>{brands.map(b => <div className="brand-logo" key={b.file}><img src={`./Asset/svg/brand/${b.file}`} alt={copy ? '' : b.name} title={b.name} width="150" height="60" loading="lazy" draggable="false"/></div>)}</div>)}</div>}
    </div></Reveal>;
}

function Portfolio({ onProject }) {
  const enabled = useContext(MotionContext);
  const [category, setCategory] = useState('Semua');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [limit, setLimit] = useState(9);
  const normalizedQuery = query.trim().toLowerCase();
  const results = archive.filter(p => (category === 'Semua' || p.category === category) && `${p.title} ${p.category} ${p.role}`.toLowerCase().includes(normalizedQuery));
  const projects = expanded || category !== 'Semua' || normalizedQuery ? results.slice(0, limit) : featured;
  return <section id="portfolio" className="portfolio section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>KARYA YANG BICARA<span className="accent">.</span></h2></div><button className="text-link" onClick={() => { if (expanded) { setExpanded(false); setCategory('Semua'); setQuery(''); } else { setExpanded(true); setLimit(9); } }}>{expanded ? 'KARYA PILIHAN' : 'SEMUA KARYA'}<ArrowRight size={21}/></button></Reveal>
    <Reveal className="portfolio-toolbar">
      <div className="filters" role="group" aria-label="Kategori karya">
        {categories.map(c => <button key={c} className={category === c ? 'selected' : ''} aria-pressed={category === c} onClick={() => { setCategory(c); setExpanded(c !== 'Semua' || expanded); setLimit(9); }}>{c}{c === category && <motion.span className="filter-line" layoutId="filter-line"/>}</button>)}
      </div>
      <label className="search-box"><Search size={15}/><span>Cari</span><input aria-label="Cari karya" type="search" placeholder="Judul atau kategori…" value={query} onChange={e => { setQuery(e.target.value); setExpanded(true); setLimit(9); }}/></label>
    </Reveal>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={`${category}-${normalizedQuery}`}
        initial={enabled ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        exit={enabled ? { opacity: 0, y: -8 } : undefined}
        transition={{ duration: enabled ? 0.28 : 0, ease: EASE }}
      >
        <motion.div className="project-grid" layout>
          <AnimatePresence mode="popLayout">{projects.map((p, i) => <ProjectCard key={`${p.category}-${p.title}-${p.media}`} project={p} index={i} onOpen={onProject}/>)}</AnimatePresence>
        </motion.div>
        {projects.length === 0 && (
          <div className="empty-state">
            {archive.length === 0 ? (
              <p>{category === 'Semua' ? 'Daftar karya belum diisi. Karya akan segera ditambahkan.' : `Belum ada karya di kategori “${category}”.`}</p>
            ) : (
              <>
                <p>{normalizedQuery ? `Tidak ada karya untuk “${query}”.` : `Belum ada karya di kategori “${category}”.`}</p>
                <button className="text-link" onClick={() => { setQuery(''); setCategory('Semua'); }}>Reset filter <X size={15}/></button>
              </>
            )}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
    {expanded && results.length > limit && <div className="load-more"><button className="outline-button" onClick={() => setLimit(v => v + 9)}>Tampilkan karya lainnya <Plus size={16}/></button><span>{projects.length} dari {results.length} karya</span></div>}
  </section>;
}

const processSteps = [
  ['01', 'THE IDEA', 'Mendengar cerita Anda. Menentukan pesan, arah visual, dan rasa yang ingin dibawa.'],
  ['02', 'THE PLAN', 'Mengembangkan konsep, referensi, dan alur kerja yang sesuai dengan kebutuhan produksi.'],
  ['03', 'THE CRAFT', 'Editing, compositing, dan visual effects. Membentuk setiap detail menjadi satu cerita.'],
  ['04', 'THE POLISH', 'Menyatukan warna, ritme, dan suara. Memastikan setiap frame bekerja sebagaimana mestinya.'],
  ['05', 'THE FINAL FRAME', 'Review bersama, sentuhan terakhir, lalu hasil yang siap menemui penontonnya.'],
];
function Awards({ onProject }) {
  const laurelPath = 'M48 94C8 68 9 30 35 5M22 61C8 60 3 49 3 44c12 0 19 6 19 17zm-5-19C5 35 6 23 8 19c11 5 13 14 9 23zm7-20C15 12 20 3 24 0c7 8 6 16 0 22zM31 79C17 79 8 70 7 64c13-2 22 4 24 15zm-3-18c-5-10-2-19 7-25 5 11 1 20-7 25zm10 24c-6-11-4-20 5-27 6 9 5 20-5 27z';
  const openCertificate = cert => onProject({
    ...cert,
    type: 'image',
    media: cert.pdf,
    category: 'Piagam & Sertifikat',
    role: 'Institut Teknologi Sains Bandung',
  });
  return <section id="awards" className="recognition section-wrap">
    <Reveal className="recognition-intro">
      <span className="eyebrow">SERTIFIKAT &amp; PIAGAM</span>
      <h2 className="display">PRESTASI &amp; <br/><span className="accent">PENGHARGAAN.</span></h2>
      <div className="award-total">
        <svg viewBox="0 0 60 100" aria-hidden="true"><path d={laurelPath} fill="currentColor"/></svg>
        <span className="display">3</span>
        <svg viewBox="0 0 60 100" aria-hidden="true"><g transform="translate(60 0) scale(-1 1)"><path d={laurelPath} fill="currentColor"/></g></svg>
        <span className="award-total-label">SERTIFIKAT &amp; PIAGAM</span>
      </div>
      <p>Dokumentasi piagam penghargaan dan sertifikat resmi <br/>Indonesian Science Competition (ISC) 2026.</p>
      <button className="text-link award-proof" onClick={() => openCertificate(certificates[0])}>LIHAT PIAGAM EMAS<ArrowUpRight size={18}/></button>
    </Reveal>
    <div className="recognition-list">
      <div className="recognition-list-head"><span>PIAGAM &amp; SERTIFIKAT RESMI</span><span>ISC · SEPTEMBER 2026</span></div>
      <ol id="recognition-list">{awards.map((award, i) => <Reveal as="li" className="recognition-row" key={award.title} delay={i * 0.045}>
        <span className="award-index">0{i + 1}</span>
        <div><h3>{award.title}</h3><p>{award.event}</p></div>
        <button className="text-link" onClick={() => openCertificate(award.cert)} aria-label={`Lihat ${award.title}`}>Lihat<ArrowUpRight size={15}/></button>
        <span className="award-year display">{award.year}</span>
      </Reveal>)}</ol>
    </div>
  </section>;
}
function BreakdownContent({ scene }) {
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const [manual, setManual] = useState(false);
  const [cut, setCut] = useState(65);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', v => { if (!manual && enabled) setCut(Math.round(90 - v * 80)); });
  const titleX = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const resize = url => url.replace('/upload/', '/upload/c_scale,w_1200,q_auto,f_auto/');
  return <section className="breakdown section-wrap" ref={ref} aria-labelledby="breakdown-title"><Reveal className="breakdown-copy"><span className="eyebrow">A LOOK UNDER THE SURFACE</span><motion.h2 id="breakdown-title" className="display" style={enabled ? { x: titleX } : {}}>FROM RAW. <br/><span className="accent">TO REAL.</span></motion.h2><p>Satu scene. Berlapis proses. <br/>Lihat bagaimana sebuah 3D environment berubah dari bentuk dasar menjadi dunia yang hidup.</p><span className="breakdown-credit">CYBERPUNK ENVIRONMENT / 2025 <br/>3D ARTIST · LIGHTING · RENDERING</span></Reveal><Reveal className="comparison"><div className="comparison-stage" style={{'--cut': `${enabled || manual ? cut : 50}%`}}><MediaImage src={resize(scene.renders[0].solid)} alt="Cyberpunk environment sebelum material dan pencahayaan"/><div className="comparison-final"><MediaImage src={resize(scene.renders[0].final)} alt="Cyberpunk environment hasil render akhir"/></div><span className="comparison-label raw-label">SOLID VIEW</span><span className="comparison-label final-label">FINAL RENDER</span><div className="comparison-divider"><span><ChevronLeft size={14}/><ChevronRight size={14}/></span></div><input aria-label="Perbandingan sebelum dan sesudah render" aria-valuetext={`${cut}% solid, ${100-cut}% final render`} type="range" min="0" max="100" value={cut} onChange={e => { setManual(true); setCut(Number(e.target.value)); }}/></div><div className="comparison-caption"><span>GESER UNTUK MELIHAT PROSESNYA</span><span>DRAG / SCROLL</span></div></Reveal></section>;
}
function Breakdown() {
  const scene = featured.find(p => p.type === 'render');
  if (!scene) return null;
  return <BreakdownContent scene={scene} />;
}
const skills = [
  { name: 'Pengajaran & Edukasi', Icon: GraduationCap },
  { name: 'Bahasa Indonesia (Medali Emas ISC 2026)', Icon: BookOpen },
  { name: 'Bahasa Inggris (ISC 2026)', Icon: Globe },
  { name: 'Sains & Teknologi (ITSB)', Icon: Atom },
  { name: 'Komunikasi & Public Speaking', Icon: Mic },
  { name: 'Penulisan & Karya Visual', Icon: PenTool },
];
function About() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 75%'] });
  return <section id="about" className="about section-wrap" ref={ref}>
    <Reveal className="about-lead"><div><span className="eyebrow">02 / TENTANG SAYA</span><h2 className="display">BERKARYA DENGAN <br/>DEDIKASI &amp; <span className="accent">MAKNA.</span></h2></div><p>Saya Sandi Oktaviana, mahasiswa Institut Teknologi Sains Bandung yang berasal dari Cikarang Selatan dan kini berdomisili di Bekasi, Indonesia. Sebelumnya, saya menempuh pendidikan SMP dan SMA di Pondok Pesantren IIBS El-Azam dan telah menyelesaikan pengabdian sebagai guru pengajar di Pondok Pesantren Etihad selama satu tahun pada 2025.</p></Reveal>
    <div className="studio-grid">
      <Reveal className="education-panel"><h3 className="panel-heading">EDUCATION & SERVICE</h3><p className="eyebrow accent">PENDIDIKAN &amp; PENGABDIAN</p><div className="education-row"><strong>Pondok Pesantren IIBS El-Azam</strong><span>SMP · 2019–2022</span><p>Sekolah Menengah Pertama.</p></div><div className="education-row"><strong>Pondok Pesantren IIBS El-Azam</strong><span>SMA · 2022–2025</span><p>Sekolah Menengah Atas.</p></div><div className="education-row"><strong>Pondok Pesantren Etihad</strong><span>2025 · 1 Tahun</span><p>Pengabdian sebagai Guru Pengajar.</p></div><div className="education-row"><strong>Institut Teknologi Sains Bandung</strong><span>Mahasiswa · Saat Ini</span><p>Perguruan Tinggi.</p></div><p className="eyebrow accent skills-heading">KETERAMPILAN &amp; KOMPETENSI</p><div className="skill-icons" role="list" aria-label="Keterampilan dan kompetensi">{skills.map(({ name, Icon }) => <span key={name} className="skill-icon" role="listitem" tabIndex={0} data-label={name} title={name} aria-label={name}><Icon size={20} aria-hidden="true" /></span>)}</div></Reveal>
      <div className="process-panel"><Reveal><h3 className="panel-heading">FROM IDEA TO FINAL FRAME</h3></Reveal><div className="process-list"><div className="process-track"><motion.div style={{ scaleY: enabled ? scrollYProgress : 1 }}/></div>{processSteps.map(([num, title, text], i) => <Reveal key={num} className="process-row" delay={i * 0.035}><span className="process-num display">{num}</span><span className="process-node"/><div><h4>{title}</h4><p>{text}</p></div></Reveal>)}</div></div>
      <Reveal className="quote-panel"><span className="quote-mark display">“</span><blockquote>Berawal dari niat, <br/>pengabdian, <br/><em>hingga karya <br/>yang bermanfaat.</em></blockquote><span className="handwriting">Sandi Oktaviana</span><div className="quote-bottom">BEKASI, INDONESIA <br/>CIKARANG SELATAN.<span className="quote-symbol" aria-hidden="true">✳</span></div></Reveal>
    </div>
  </section>;
}

function Journey({ onProject }) {
  const [open, setOpen] = useState(0);
  return <section id="experience" className="journey section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">03 / THE JOURNEY</span><h2>TERUS BELAJAR. TERUS BERKARYA<span className="accent">.</span></h2></div></Reveal>
    <div className="journey-grid"><div className="experience-list">{experiences.map((job, i) => <Reveal className={`experience-row ${open === i ? 'is-open' : ''}`} key={job.title}><button aria-expanded={open === i} aria-controls={`job-${i}`} onClick={() => setOpen(open === i ? null : i)}><span className="experience-date">{job.date}</span><span><h3>{job.title}</h3><span className="experience-place">{job.place}</span></span>{open === i ? <Minus size={18}/> : <Plus size={18}/>}</button><AnimatePresence initial={false}>{open === i && <motion.div id={`job-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}><p>{job.text}</p></motion.div>}</AnimatePresence></Reveal>)}</div>
    <Reveal className="awards-panel"><p className="eyebrow">CERTIFICATES &amp; AWARDS</p><h3 className="display">SERTIFIKAT &amp; <br/><span className="accent">PIAGAM.</span></h3><div className="award-list">{certificates.map((cert, i) => <button key={cert.title} onClick={() => onProject({ ...cert, type: 'image', media: cert.pdf, category: 'Piagam & Sertifikat', role: 'Institut Teknologi Sains Bandung' })}><span>{String(i + 1).padStart(2, '0')}</span><span>{cert.title}<small>{cert.subtitle}</small></span><ArrowUpRight size={19}/></button>)}</div></Reveal></div>
  </section>;
}

function Contact({ onProject }) {
  const [sent, setSent] = useState(false);
  const send = e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Halo Sandi, saya ${data.get('name')}.\n\nJenis proyek: ${data.get('type')}\n${data.get('message')}`;
    window.open(`https://wa.me/6283109410365?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };
  return <section id="contact" className="contact section-wrap">
    <div className="contact-grid"><Reveal className="contact-intro"><span className="eyebrow">04 / HUBUNGI SAYA</span><h2 className="display">LET’S WORK <br/>TOGETHER<span className="accent">.</span></h2><p>Ada ide atau kolaborasi yang ingin dibahas? <br/>Jangan ragu untuk terhubung.</p><Magnetic href="https://wa.me/6283109410365" target="_blank" rel="noopener noreferrer" className="contact-cta"><span className="round-arrow"><ArrowUpRight size={21}/></span>MULAI PERCAKAPAN</Magnetic></Reveal>
    <Reveal className="contact-links" delay={0.1}><a href="mailto:sandioktaviana06@gmail.com"><Mail/><span><small>EMAIL</small>sandioktaviana06@gmail.com</span><ArrowUpRight size={16}/></a><a href="https://www.instagram.com/54nd1_747/" target="_blank" rel="noopener noreferrer"><Instagram/><span><small>INSTAGRAM</small>@54nd1_747</span><ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/sandi-oktaviana" target="_blank" rel="noopener noreferrer"><Linkedin/><span><small>LINKEDIN</small>Sandi Oktaviana</span><ArrowUpRight size={16}/></a><a href="tel:+6283109410365"><Phone/><span><small>PHONE / WHATSAPP</small>0831-0941-0365</span><ArrowUpRight size={16}/></a><div><MapPin/><span><small>BASED IN</small>Bekasi, Indonesia</span></div></Reveal>
    <Reveal className="contact-reel" delay={0.2}><button onClick={() => featured[0] && onProject(featured[0])} disabled={!featured[0]} aria-label="Pratinjau portofolio"><div className="reel-screen"><span className="reel-screen-top">SANDI®<span>PORTFOLIO</span></span>{featured[0]?.image && <MediaImage src={featured[0].image} alt="Pratinjau portofolio Sandi Oktaviana"/>}<span className="reel-screen-title display">MAKE IT <br/><span>FEEL REAL.</span></span><span className="play-circle"><Play size={18} fill="currentColor"/></span></div><span className="reel-caption">{featured[0] ? 'PRESS PLAY. PREVIEW SHOWCASE.' : 'KARYA AKAN SEGERA DITAMBAHKAN.'}</span></button></Reveal></div>
    <Reveal><details className="project-brief"><summary>Ceritakan proyek Anda <Plus size={19}/></summary><form onSubmit={send}><label>Nama Anda<input name="name" required placeholder="Nama atau brand" autoComplete="name" maxLength="100"/></label><label>Jenis proyek<select name="type"><option>Film & Video Editing</option><option>VFX & CGI</option><option>3D & Compositing</option><option>Commercial Content</option><option>Photography</option><option>Website</option><option>Kolaborasi lainnya</option></select></label><label className="brief-message">Tentang proyek<textarea name="message" required rows="3" placeholder="Ceritakan ide, kebutuhan, dan perkiraan waktunya…" maxLength="3000"/></label><button className="solid-button" type="submit">Lanjut ke WhatsApp <ArrowUpRight size={18}/></button><p className="form-note" role="status">{sent ? 'Draft pesan siap di WhatsApp. Tekan Kirim di sana untuk memulai percakapan.' : 'Brief akan dibuka sebagai draft pesan di WhatsApp.'}</p></form></details></Reveal>
  </section>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const [renderMode, setRenderMode] = useState('final');
  const [shot, setShot] = useState(0);
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const [retried, setRetried] = useState(0);
  const enabled = useContext(MotionContext);
  const activeShot = project.type === 'render' ? project.renders[shot] : null;
  const embedType = activeShot?.video ? 'youtube' : activeShot?.drive ? 'drive' : project.type;
  const embedMedia = activeShot?.video || activeShot?.drive?.match(/\/d\/([^/]+)/)?.[1] || project.media;
  const isVideo = ['youtube', 'drive'].includes(embedType);
  const availableModes = [['layout', 'Layout'], ['solid', 'Solid'], ['material', 'Material'], ['lighting', 'Lighting'], ['final', 'Final render']].filter(([mode]) => activeShot?.[mode] && !(mode === 'solid' && activeShot.hideSolidMode));
  const effectiveMode = activeShot?.[renderMode] ? renderMode : availableModes[0]?.[0];
  const rendered = activeShot?.[effectiveMode] || activeShot?.image || project.image;
  const sourceUrl = embedType === 'youtube' ? `https://www.youtube.com/watch?v=${embedMedia}` : embedType === 'drive' ? `https://drive.google.com/file/d/${embedMedia}/view` : project.type === 'render' ? rendered : project.media || project.image;
  const changeShot = next => { setMediaLoaded(false); setMediaFailed(false); setShot(next); };
  useEffect(() => {
    const previous = document.activeElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.focus();
    const listener = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const nodes = [...ref.current.querySelectorAll('button, a[href], input, select, textarea, iframe')].filter(n => !n.disabled && n.getClientRects().length);
        const first = nodes[0]; const last = nodes.at(-1);
        if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', listener);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', listener); previous?.focus(); };
  }, [onClose]);
  useEffect(() => {
    if (!isVideo) return;
    const timer = setTimeout(() => { if (!mediaLoaded) setMediaFailed(true); }, 14000);
    return () => clearTimeout(timer);
  }, [mediaLoaded, retried, isVideo, embedMedia]);
  return <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <motion.div ref={ref} className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex="-1" initial={enabled ? { y: 45, scale: 0.97 } : false} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      <div className="dialog-heading"><span className="eyebrow">{project.category} {project.year && ` / ${project.year}`}</span><button onClick={onClose} className="icon-button" aria-label="Tutup karya"><X/></button></div>
      <div className={`dialog-media ${!isVideo ? 'still' : ''}`}>
        {isVideo ? <>{!mediaLoaded && <div className="media-loading" role="status">{mediaFailed ? <><p>Preview belum bisa dimuat. Buka sumber aslinya untuk menonton.</p><button className="outline-button" onClick={() => { setMediaFailed(false); setMediaLoaded(false); setRetried(v => v + 1); }}>Coba lagi</button></> : <><span className={enabled ? 'loading-ring' : 'loading-ring paused'}/><p>Memuat film…</p></>}</div>}<iframe key={`${embedMedia}-${retried}`} src={embedType === 'youtube' ? `https://www.youtube-nocookie.com/embed/${embedMedia}?autoplay=1&rel=0` : `https://drive.google.com/file/d/${embedMedia}/preview`} title={project.title} width="1280" height="720" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen onLoad={() => { setMediaLoaded(true); setMediaFailed(false); }} onError={() => setMediaFailed(true)}/></> : <MediaImage src={rendered} alt={project.title} priority/>}
      </div>
      {project.type === 'render' && (availableModes.length > 0 || project.renders.length > 1) && <div className="render-controls"><div role="group" aria-label="Tahap render">{availableModes.map(([mode, label]) => <button key={mode} className={effectiveMode === mode ? 'selected' : ''} onClick={() => setRenderMode(mode)} aria-pressed={effectiveMode === mode}>{label}</button>)}</div>{project.renders.length > 1 && <div className="shot-controls"><button className="icon-button" aria-label="Shot sebelumnya" onClick={() => changeShot((shot - 1 + project.renders.length) % project.renders.length)}><ChevronLeft/></button><span>SHOT {shot + 1} / {project.renders.length}</span><button className="icon-button" aria-label="Shot selanjutnya" onClick={() => changeShot((shot + 1) % project.renders.length)}><ChevronRight/></button></div>}</div>}
      <div className="dialog-description"><div><h2 id="dialog-title">{project.title}</h2>{project.role && <span className="accent">{project.role}</span>}<p>{project.description}</p></div>{sourceUrl && <a className="outline-button" href={sourceUrl} target="_blank" rel="noopener noreferrer">{project.type === 'website' ? 'Kunjungi website' : sourceUrl.endsWith('.pdf') ? 'Buka dokumen PDF' : 'Buka sumber asli'}<ExternalLink size={15}/></a>}</div>
      {isVideo && <p className="embed-note">Jika video dibatasi oleh pemiliknya, gunakan “Buka sumber asli”.</p>}
    </motion.div>
  </motion.div>;
}

function App() {
  const [motionOn, setMotionOn] = useState(() => { try { return localStorage.getItem('renando-motion') !== 'off'; } catch { return true; } });
  const enabled = motionOn;
  const [project, setProject] = useState(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  useEffect(() => { document.documentElement.dataset.motion = enabled ? 'on' : 'off'; }, [enabled]);
  const toggle = () => { setMotionOn(!motionOn); try { localStorage.setItem('renando-motion', motionOn ? 'off' : 'on'); } catch {} };
  const close = React.useCallback(() => setProject(null), []);
  return <MotionContext.Provider value={enabled}>
    <MotionConfig reducedMotion={enabled ? 'never' : 'always'} transition={{ ease: EASE }}>
      <a className="skip-link" href="#portfolio">Lewati ke karya</a>
      <motion.div className="reading-progress" style={{ scaleX: enabled ? progress : scrollYProgress }}/>
      <Header enabled={enabled} onToggle={toggle}/>
      <main>
        <Hero onProject={setProject}/>
        <Portfolio onProject={setProject}/>
        <Awards onProject={setProject}/>
        <Breakdown/>
        <About/>
        <Journey onProject={setProject}/>
        <Contact onProject={setProject}/>
      </main>
      <footer className="footer">
        <a className="wordmark" href="#home">SANDI<span>®</span></a>
        <span>© {new Date().getFullYear()} SANDI OKTAVIANA. CIKARANG SELATAN · BEKASI.</span>
        <div>
          <a href="https://www.instagram.com/54nd1_747/" target="_blank" rel="noopener noreferrer" aria-label="Instagram 54nd1_747"><Instagram size={17}/></a>
          <a href="https://www.linkedin.com/in/sandi-oktaviana" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Sandi Oktaviana"><Linkedin size={17}/></a>
          <a href="#home" aria-label="Kembali ke atas"><ArrowUpRight size={18}/></a>
        </div>
      </footer>
      <AnimatePresence>{project && <ProjectDialog key={project.title} project={project} onClose={close}/>}</AnimatePresence>
    </MotionConfig>
  </MotionContext.Provider>;
}

createRoot(document.getElementById('root')).render(<App/>);
