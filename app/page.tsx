'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Menu, Monitor, Pause, Play, School, X } from 'lucide-react';
import { courseDetails } from './course-details';

const courses = [
  { name: 'Guitar', slug: 'guitar', category: 'Strings', description: 'Chords, riffs and fingerstyle. Build confidence from your first strum.' },
  { name: 'Bass Guitar', slug: 'bass', category: 'Strings', description: 'Lock into the groove with timing, technique and melodic bass lines.' },
  { name: 'Violin', slug: 'violin', category: 'Strings', description: 'Explore bow control, intonation and expressive melodies.' },
  { name: 'Piano', slug: 'piano', category: 'Keys', description: 'Learn chords, melodies and sight-reading at the keyboard.' },
  { name: 'Drums', slug: 'drums', category: 'Percussion', description: 'Develop coordination, rhythm and fills behind the kit.' },
  { name: 'Vocal Training', slug: 'voice', category: 'Voice', description: 'Build breath control, pitch and confidence in your singing.' },
];
const filters = ['All classes', 'Strings', 'Keys', 'Percussion', 'Voice'];

function Brand() {
  return <a className="brand" href="#top" aria-label="Listen And Learn Music Academy home">
    <span className="brand-symbol" aria-hidden="true"><i /><i /><i /><i /><i /></span>
    <span className="brand-name">Listen And Learn<small>MUSIC ACADEMY</small></span>
  </a>;
}

function Wave({ className = '' }: { className?: string }) {
  return <span className={'wave ' + className} aria-hidden="true">{Array.from({ length: 23 }, (_, i) => <i key={i} style={{ '--i': i, '--h': [16,25,12,33,21,40,27,17,37,48,24,42,19,34,45,23,36,15,29,19,33,12,21][i] + 'px' } as React.CSSProperties} />)}</span>;
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [filter, setFilter] = useState('All classes');
  const [mode, setMode] = useState<'Online' | 'On campus'>('Online');
  const [menu, setMenu] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [course, setCourse] = useState('');
  const [detail, setDetail] = useState<string | null>(null);
  const [name, setName] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const detailDialog = useRef<HTMLDialogElement>(null);
  const page = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: .12 });
    page.current?.querySelectorAll('.reveal').forEach(el => { el.classList.add('observe'); observer.observe(el); });
    return () => { observer.disconnect(); };
  }, []);
  useEffect(() => {
    if (!playing || enrolling) return;
    const timer = window.setInterval(() => setSlide(s => (s + 1) % courses.length), 8000);
    return () => window.clearInterval(timer);
  }, [playing, enrolling, slide]);
  useEffect(() => {
    if (detail && !detailDialog.current?.open) detailDialog.current?.showModal();
    if (!detail && detailDialog.current?.open) detailDialog.current.close();
  }, [detail]);
  useEffect(() => {
    if (enrolling && !dialog.current?.open) dialog.current?.showModal();
    if (!enrolling && dialog.current?.open) dialog.current.close();
  }, [enrolling]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  function selectSlide(index: number) {
    setSlide((index + courses.length) % courses.length);
    setPlaying(false);
  }
  function openEnroll(selected = '', option: 'Online' | 'On campus' = mode) {
    setDetail(null); setCourse(selected); setMode(option); setMenu(false); setEnrolling(true);
  }
  const detailCourse = courses.find(c => c.slug === detail);
  function sendEnquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = `Hello Listen And Learn Music Academy! My name is ${name}. I’m interested in ${course} classes (${mode}). Please share enrolment details.`;
    window.open('https://wa.me/918981112137?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    setEnrolling(false);
  }
  return <main id="top" ref={page}>
    <header className="header"><div className="nav-wrap">
      <Brand />
      <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
      <nav className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">
        <a href="#courses" onClick={() => setMenu(false)}>Classes</a>
        <a href="#learning" onClick={() => setMenu(false)}>Learning options</a>
        <a href="#about" onClick={() => setMenu(false)}>Academy</a>
        <button className="nav-cta" onClick={() => openEnroll()}>Enrol now <ArrowUpRight size={17} /></button>
      </nav>
    </div></header>

    <section className="hero" aria-label="Music academy introduction">
      <div className="hero-images" aria-hidden="true">
        {courses.map((c, i) => <div key={c.slug} className={'hero-image ' + (i === slide ? 'active' : '')}>
          <Image src={i === 0 ? '/spotlight-guitar-studio.webp' : '/course-' + c.slug + '.webp'} alt="" fill priority={i === 0} sizes="(max-width: 760px) 100vw, 70vw" />
        </div>)}
      </div>
      <div className="hero-overlay" />
      <div className="hero-content shell">
        <div className="hero-copy">
          <div className="eyebrow light"><span className="red-line" /> MUSIC CLASSES</div>
          <h1>FIND YOUR<br /><span>SOUND.</span></h1>
          <p>From your first note to your next performance. Learn music online or on campus.</p>
          <div className="hero-actions">
            <a className="primary" href="#courses">Explore classes <ArrowDown size={19} /></a>
            <button className="outline" onClick={() => openEnroll()}>Enrol now <ArrowUpRight size={18} /></button>
          </div>
        </div>
        <div className="spotlight">
          <div className="spotlight-info"><AudioLines size={19} /><span>INSTRUMENT SPOTLIGHT<strong>{courses[slide].name}</strong></span></div>
          <div className="spotlight-controls">
            <button onClick={() => selectSlide(slide - 1)} aria-label="Previous instrument"><ArrowLeft size={17} /></button>
            <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause spotlight' : 'Play spotlight'}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
            <button onClick={() => selectSlide(slide + 1)} aria-label="Next instrument"><ArrowRight size={17} /></button>
          </div>
        </div>
        <div className="slide-tabs" aria-label="Choose spotlight instrument">
          {courses.map((c, i) => <button key={c.slug} className={slide === i ? 'selected' : ''} onClick={() => selectSlide(i)} aria-label={c.name + ' spotlight'} aria-pressed={slide === i}><span>0{i + 1}</span><i>{slide === i && <b key={slide} className={playing ? 'progress run' : 'progress'} />}</i></button>)}
        </div>
      </div>
    </section>

    <div className="ticker" aria-hidden="true"><div className="ticker-track">{Array.from({ length: 8 }, (_, i) => <span key={i}>LEARN <b>✳</b> CREATE <b>✳</b> PERFORM <b>✳</b></span>)}</div></div>

    <section className="courses shell" id="courses">
      <div className="section-head reveal"><div><div className="eyebrow"><span className="red-line" /> THE CLASS COLLECTION</div><h2>Explore the classes<span>.</span></h2></div><p>Pick an instrument or find your voice. Every class starts with a conversation.</p></div>
      <div className="filters" aria-label="Filter classes">
        {filters.map(f => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)} aria-pressed={filter === f}>{f}</button>)}
      </div>
      <div className="course-grid">
        {courses.map((c, i) => (filter === 'All classes' || filter === c.category) && <article className="course-card" key={c.slug}>
          <div className="course-image"><Image src={'/course-' + c.slug + '.webp'} alt={c.name} fill sizes="(max-width: 600px) 100vw, (max-width: 950px) 50vw, 33vw" /><span className="course-index">0{i + 1}</span></div>
          <div className="course-body"><span className="category">{c.category}</span><h3>{c.name}</h3><p>{c.description}</p>
            <button onClick={() => setDetail(c.slug)} aria-label={'View ' + c.name + ' course details'}>View course details <ArrowUpRight size={17} /></button>
          </div>
        </article>)}
      </div>
      <aside className="offer-banner reveal">
        <div><div className="eyebrow">EARLY-BIRD OFFER</div><strong>15% off online classes</strong><p>Enrol within 7 days to enquire about the offer.</p></div>
        <button className="primary" onClick={() => openEnroll('', 'Online')}>Enquire online <ArrowUpRight size={18} /></button>
      </aside>
    </section>

    <section className="learning" id="learning"><div className="shell reveal">
      <div className="eyebrow light"><span className="red-line" /> LEARNING OPTIONS</div>
      <h2>Make it your way<span>.</span></h2>
      <div className="learning-panel">
        <div className="mode-tabs" aria-label="Learning options">
          {(['Online', 'On campus'] as const).map(m => <button key={m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)} aria-pressed={mode === m}>{m === 'Online' ? <Monitor size={19} /> : <School size={19} />}{m}</button>)}
        </div>
        <div className="mode-content" key={mode}><Wave /><h3>{mode === 'Online' ? 'Learn from anywhere.' : 'Learn in the room.'}</h3>
          <p>{mode === 'Online' ? 'Join online classes from your own space. Ask about the 15% early-bird offer when you enrol within 7 days.' : 'Explore hands-on music classes at the academy. Contact us for campus details and availability.'}</p>
          <button className="primary" onClick={() => openEnroll('', mode)}>Enquire about {mode.toLowerCase()} <ArrowUpRight size={18} /></button>
        </div>
      </div>
    </div></section>
    <section className="about shell reveal" id="about"><div><div className="eyebrow"><span className="red-line" /> THE ACADEMY</div><h2>Take the next step<span>.</span></h2><p>Ask about exam facilities under Trinity College London and London College of Music.</p></div><button className="primary" onClick={() => openEnroll()}>Enrol for classes <ArrowUpRight size={18} /></button></section>
    <footer><div className="shell footer-inner"><Brand /><a href="tel:+918981112137">Call +91 898 111 2137 <ArrowUpRight size={16} /></a><a href="https://wa.me/918981112137">WhatsApp <ArrowUpRight size={16} /></a></div></footer>

    <dialog className="details-dialog" ref={detailDialog} aria-labelledby="detail-title" onClose={() => setDetail(null)} onClick={e => { if (e.target === e.currentTarget) setDetail(null); }}>
      {detailCourse && <div className="details-layout">
        <div className="details-image"><Image src={'/course-' + detailCourse.slug + '.webp'} alt="" fill sizes="(max-width: 600px) 100vw, 620px" />
          <button className="details-close" onClick={() => setDetail(null)} aria-label="Close course details"><X size={21} /></button>
        </div>
        <div className="details-scroll">
          <div className="eyebrow"><span className="red-line" /> {detailCourse.category} COURSE</div>
          <h2 id="detail-title">{detailCourse.name}<span>.</span></h2>
          <p className="details-intro">{courseDetails[detailCourse.slug].intro}</p>
          {courseDetails[detailCourse.slug].sections.map(section => <section className="detail-section" key={section.title}>
            <h3>{section.title}</h3><p>{section.text}</p>
          </section>)}
        </div>
        <div className="details-footer"><button className="primary" onClick={() => openEnroll(detailCourse.name)}>Enquire about {detailCourse.name} <ArrowUpRight size={18} /></button></div>
      </div>}
    </dialog>
    <dialog ref={dialog} onClose={() => setEnrolling(false)} onClick={e => { if (e.target === e.currentTarget) setEnrolling(false); }}>
      <div className="dialog-content"><button className="close" onClick={() => setEnrolling(false)} aria-label="Close enrolment"><X size={20} /></button>
        <div className="eyebrow"><span className="red-line" /> ENROLMENT</div><h2>Get in touch<span>.</span></h2>
        <p>Send your class enquiry to the academy on WhatsApp.</p>
        <form onSubmit={sendEnquiry}>
          <label>Your name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" /></label>
          <label>Class<select required value={course} onChange={e => setCourse(e.target.value)}><option value="">Select a class</option>{courses.map(c => <option key={c.slug}>{c.name}</option>)}</select></label>
          <label>Learning option<select value={mode} onChange={e => setMode(e.target.value as 'Online' | 'On campus')}><option>Online</option><option>On campus</option></select></label>
          <button className="primary" type="submit">Continue to WhatsApp <ArrowUpRight size={18} /></button>
        </form>
      </div>
    </dialog>
  </main>;
}

