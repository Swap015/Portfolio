import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import avatar from "./assets/avator.png";
import connect from "./assets/ConnectApp.png";
import attendance from "./assets/AttendanceTracker.png";
import store from "./assets/Ecommerce.png";
import Contact from "./sections/Contact";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {name:"Recall_it", type:"AI / Knowledge workspace", description:"Personal knowledge assistant for notes, documents and YouTube, with retrieval-augmented generation and source citations.", stack:"React · Node.js · Qdrant · MongoDB", repo:"Recall_it"},
  {name:"Connect",type:"Full-stack application",description:"A real-time communication application.",stack:"React · Node.js",image:connect,repo:"Connect_App_Frontend",demo:"https://connect-app-nine.vercel.app/"},
  {name:"Work-Space",type:"Attendance management",description:"A web application for tracking attendance.",stack:"React · Node.js",image:attendance,repo:"Attendace_Tracer_Frontend",demo:"https://attendance-tracer-frontend.vercel.app/"},
  {name:"Prime-Store",type:"E-commerce",description:"An online shopping application.",stack:"Web development",image:store,repo:"PrimeStore"}
];
const skills = [["Frontend","JavaScript","React","HTML / CSS","Tailwind CSS","Redux"],["Backend","Node.js","Express","REST APIs","MongoDB"],["AI & tools","RAG","Embeddings","Qdrant","Git","Postman","GSAP"]];

export default function App(){
 const root=useRef(null);
 useLayoutEffect(()=>{
  const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   gsap.from(".hero-line",{y:35,opacity:0,duration:.8,stagger:.12,ease:"power3.out"});
   gsap.from(".hero-art",{scale:.94,opacity:0,duration:1,ease:"power2.out"});
   gsap.utils.toArray("[data-reveal]").forEach(el=>gsap.from(el,{y:42,opacity:0,duration:.75,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 92%",once:true}}));
   gsap.to(".orbit",{rotation:360,duration:24,repeat:-1,ease:"none"});
   gsap.to(".read-progress",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:true}});
  },root);
  return ()=>mm.revert();
 },[]);
 return <div ref={root} className="folio">
  <div className="read-progress" aria-hidden="true"/>
  <a className="skip" href="#home">Skip to content</a>
  <header className="folio-nav"><a className="brand" href="#home">SM<span>.</span></a><nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav><a className="nav-github" href="https://github.com/Swap015">GitHub ↗</a></header>
  <main>
   <section id="home" className="hero shell">
    <div className="hero-copy"><p className="eyebrow hero-line">01 / INDEPENDENT DEVELOPER</p><h1><span className="hero-line">Building</span><span className="hero-line accent">digital</span><span className="hero-line">experiences.</span></h1><p className="hero-line hero-description">I'm Swapnil Motghare — a MERN stack developer exploring intelligent applications with AI and RAG.</p><div className="hero-line actions"><a className="primary" href="#projects">Explore my work ↘</a><a className="secondary" href={import.meta.env.BASE_URL+"Swapnil_Motghare_Resume.pdf"} download>Résumé ↓</a></div></div>
    <div className="hero-art"><div className="orbit" aria-hidden="true"/><img src={avatar} alt="Swapnil Motghare"/><span className="art-label">SM / DEVELOPER</span></div>
   </section>
   <div className="ticker"><span>DESIGN ✳ DEVELOPMENT ✳ INTELLIGENCE ✳</span><span aria-hidden="true"> DESIGN ✳ DEVELOPMENT ✳ INTELLIGENCE ✳</span></div>
   <section id="projects" className="shell block"><p className="eyebrow">02 / SELECTED WORK</p><h2 data-reveal>Ideas into <em>reality.</em></h2><div className="work-grid">{projects.map((p,i)=><article className="work-card" key={p.name} data-reveal><div className="project-visual">{p.image?<img src={p.image} alt={p.name+" application screenshot"} loading="lazy"/>:<div className="recall-art" aria-hidden="true"><span>R<span className="accent">.</span></span><small>KNOWLEDGE / CONNECTED</small></div>}<span className="project-number">0{i+1}</span></div><div className="project-info"><p className="eyebrow">{p.type}</p><h3>{p.name}</h3><p>{p.description}</p><small>{p.stack}</small><div className="actions"><a href={"https://github.com/Swap015/"+p.repo}>Source ↗</a>{p.demo&&<a href={p.demo}>Live demo ↗</a>}</div></div></article>)}</div></section>
   <section id="about" className="shell block about"><p className="eyebrow">03 / ABOUT ME</p><h2 data-reveal>Curious by nature.<br/><em>Builder by choice.</em></h2><p data-reveal>I build user-focused web applications using React, Node.js, Express and MongoDB. I enjoy turning complex ideas into practical products, and I'm expanding my skills in AI-powered search and retrieval systems.</p><a href="https://www.linkedin.com/in/swapnil-motghare/">Connect on LinkedIn ↗</a></section>
   <section id="skills" className="shell block"><p className="eyebrow">04 / TOOLKIT</p><h2 data-reveal>What I <em>work with.</em></h2><div className="skill-grid">{skills.map(([title,...items])=><article data-reveal key={title}><h3>{title}</h3><div>{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></section>
   <div className="contact-wrap"><div className="shell contact-heading"><p className="eyebrow">05 / CONTACT</p><h2 data-reveal>Let's make<br/><em>something.</em></h2></div><Contact/></div>
  </main>
  <footer className="shell folio-footer"><span>© {new Date().getFullYear()} Swapnil Motghare</span><a href="https://github.com/Swap015">GitHub ↗</a><a href="https://www.linkedin.com/in/swapnil-motghare/">LinkedIn ↗</a><a href="#home">Back to top ↑</a></footer>
 </div>;
}
