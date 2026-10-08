import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { profile, skills, fallbackProjects } from './data';
import './styles.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch(`${API}/api/projects`).then(r => r.ok ? r.json() : Promise.reject()).then(setProjects).catch(() => setProjects(fallbackProjects));
  }, []);

  const submit = async e => {
    e.preventDefault(); setStatus('Sending...');
    try {
      const r = await fetch(`${API}/api/messages`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.message);
      setStatus(data.message); setForm({ name:'', email:'', message:'' });
    } catch (err) { setStatus(err.message || 'Backend unavailable. Please check your API URL.'); }
  };

  return <>
    <nav className="nav"><a className="logo" href="#home">DEV<span>.</span></a><div className="links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div></nav>
    <main>
      <section id="home" className="hero"><div className="hero-copy"><p className="eyebrow">HELLO, I'M DEV</p><h1>Building the web.<br/><span>Exploring AI.</span></h1><p className="lead">{profile.role}. I enjoy building useful digital products with modern web technologies and machine learning.</p><div className="actions"><a className="btn primary" href="#projects">View Projects</a><a className="btn secondary" href="#contact">Contact Me</a></div><div className="mini"><span>🎓 {profile.university}</span><span>💻 Full Stack + AI</span></div></div><div className="hero-card"><div className="avatar">D</div><h2>DEV</h2><p>Developer in progress.</p><div className="card-line"/><p className="muted">C++ • Python • React • Node • MongoDB</p></div></section>

      <section id="about" className="section"><p className="eyebrow">ABOUT ME</p><h2>Learning by building.</h2><div className="about-grid"><p>I am a BCA student at Galgotias University focused on becoming a Full Stack AI Engineer. My current learning path combines DSA in C++, Python for AI/ML, and the MERN stack for full-stack development.</p><p>I like turning ideas into working projects, learning through hands-on development, and continuously improving my problem-solving and software engineering skills.</p></div></section>

      <section id="skills" className="section alt"><p className="eyebrow">TECH STACK</p><h2>Skills & tools</h2><div className="skill-grid">{skills.map(([name, desc]) => <div className="skill" key={name}><strong>{name}</strong><span>{desc}</span></div>)}</div></section>

      <section id="projects" className="section"><p className="eyebrow">MY WORK</p><h2>Featured projects</h2><div className="project-grid">{projects.map((p,i)=><article className="project" key={p._id || i}><div className="project-number">0{i+1}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tech?.map(t=><span key={t}>{t}</span>)}</div><div className="project-links">{p.github && p.github !== '#' && <a href={p.github}>GitHub ↗</a>}{p.live && p.live !== '#' && <a href={p.live}>Live Demo ↗</a>}</div></article>)}</div></section>

      <section id="contact" className="section contact"><div><p className="eyebrow">GET IN TOUCH</p><h2>Let's build something.</h2><p className="muted">Have an idea, internship opportunity, or project collaboration? Send me a message.</p><div className="contact-links"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a></div></div><form onSubmit={submit}><input required placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input required type="email" placeholder="Email address" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><textarea required rows="5" placeholder="Your message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/><button className="btn primary" type="submit">Send Message</button>{status && <small>{status}</small>}</form></section>
    </main><footer>© {new Date().getFullYear()} DEV. Built with React, Node.js & MongoDB.</footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
