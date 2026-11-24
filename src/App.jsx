import { useState, useEffect, useRef } from 'react'
import './App.css'

const NAV = ['Home','About','Experience','Expertise','Credentials','Leadership','Contact']
const experience = [
  { company:'PwC Switzerland', role:'Senior Manager, Cybersecurity and Privacy', period:'Apr 2025 – Present', location:'Zurich, Switzerland', desc:'Senior Manager leading cybersecurity and privacy engagements for clients across Switzerland.' },
  { company:'PwC UK', role:'Senior Manager, Supply Chain Cybersecurity Lead – Cyber Risk Advisory', period:'Nov 2022 – Jul 2024', location:'Greater Manchester, UK', desc:'Governance, team management and delivery of cyber assurance and transformation projects at multinational and UK-based clients.' },
  { company:'PwC UK', role:'Senior Manager, Global Cyber TPRM Managed Services Leader', period:'Aug 2017 – Nov 2022', location:'London / Manchester, UK', desc:'Led a £7M global TPRM operation with a team of 27 — supplier risk triaging, assessments, ongoing assurance and continuous monitoring. Directed global TPRM tool deployment, achieving 800% efficiency improvement through standardisation and automation.' },
  { company:'Barclays', role:'Assistant Vice President – Global Information Security (Global Supplier Assurance)', period:'Nov 2015 – Aug 2017', location:'London, UK', desc:'Designed a global cybersecurity assurance program with due-diligence and continuous monitoring capabilities, engaging senior stakeholders, regulators and business leaders.' },
  { company:'EY', role:'Senior Consultant – Cyber Security & Resilience', period:'Dec 2012 – Nov 2015', location:'London, UK', desc:'Drove cybersecurity transformations across financial services, telecom, government and technology. Built strategies, frameworks and target operating models.' },
  { company:'Aviva', role:'IT Auditor', period:'Nov 2011 – Nov 2012', location:'London / Norwich, UK', desc:'Supported IT and business-led audits, fieldwork, risk identification and global issue tracking across four regions.' },
  { company:'NatWest Group', role:'Accounts Officer', period:'Nov 2010 – Oct 2011', location:'Manchester, UK', desc:'Banking operations and information security management.' },
]
const expertise = [
  { title:'Cyber Risk Advisory', desc:'Cyber risk management, enterprise risk assessments, cyber assurance and strategic risk advisory.' },
  { title:'Supply Chain Cybersecurity', desc:'Third-party risk management, supplier assurance, continuous monitoring and supply chain cyber resilience.' },
  { title:'Third-Party Risk Management', desc:'Supplier risk triaging, due diligence, ongoing assurance and continuous monitoring of material suppliers.' },
  { title:'Information Security Governance', desc:'Governance frameworks, target operating models, security program management.' },
  { title:'Regulatory Compliance', desc:'NIST, ISO 27001, GDPR, EBA, PRA, MAS, NIS 2.' },
  { title:'Cloud Security', desc:'Cloud security assessments, secure architecture and cloud transformation.' },
  { title:'AI Governance', desc:'ISO 42001 AI management systems and responsible AI governance.' },
  { title:'Cybersecurity Transformation', desc:'Large-scale cyber transformations, managed services, operational efficiency.' },
]
const leadership = [
  { org:'EY Foundation', role:'Business Coach — EY Foundation Accelerate', period:'Apr 2015 – Jan 2016', desc:'Coached young social entrepreneurs on financial performance and operational efficiency.' },
  { org:'MOSI', role:'STEM Ambassador', period:'2008 – 2011', desc:'Career talks, after-school STEM clubs and competition judging at the Museum of Science & Industry, Manchester.' },
  { org:'University of Manchester', role:'Guest Speaker, Gold Mentor & Career Coach', period:'Sep 2014 – Present', desc:'Mentoring students and alumni; 100% of mentees placed in graduate roles with top organisations.' },
]

function Counter({ value, suffix='' }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(()=>{
    const el = ref.current
    if(!el) return
    const obs = new IntersectionObserver(([e])=>{
      if(e.isIntersecting){
        const target = parseFloat(value)
        let start = null
        const dur = 1400
        const step = (ts)=>{
          if(!start) start=ts
          const p = Math.min((ts-start)/dur,1)
          setN(Math.round(target*p*10)/10)
          if(p<1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
        obs.disconnect()
      }
    },{threshold:.4})
    obs.observe(el)
    return ()=>obs.disconnect()
  },[value])
  return <span ref={ref}>{n}{suffix}</span>
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  useEffect(()=>{
    const onScroll = ()=> setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    const obs = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('in') }) },{threshold:.15})
    document.querySelectorAll('.reveal').forEach(el=>obs.observe(el))
    return ()=>{ window.removeEventListener('scroll',onScroll); obs.disconnect() }
  },[])

  useEffect(()=>{
    const canvas = document.getElementById('net-canvas')
    if(!canvas) return
    const ctx = canvas.getContext('2d')
    let w,h, nodes=[], raf
    const resize = ()=>{ w=canvas.width=window.innerWidth; h=canvas.height=window.innerHeight; nodes=Array.from({length:60},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3})) }
    resize(); window.addEventListener('resize',resize)
    const draw = ()=>{
      ctx.clearRect(0,0,w,h)
      nodes.forEach(n=>{ n.x+=n.vx; n.y+=n.vy; if(n.x<0||n.x>w)n.vx*=-1; if(n.y<0||n.y>h)n.vy*=-1 })
      for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
        const dx=nodes[i].x-nodes[j].x, dy=nodes[i].y-nodes[j].y, d=Math.hypot(dx,dy)
        if(d<140){ ctx.strokeStyle=`rgba(67,140,255,${.15*(1-d/140)})`; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(nodes[i].x,nodes[i].y); ctx.lineTo(nodes[j].x,nodes[j].y); ctx.stroke() }
      }
      nodes.forEach(n=>{ ctx.fillStyle='#438cff'; ctx.beginPath(); ctx.arc(n.x,n.y,1.5,0,Math.PI*2); ctx.fill() })
      raf=requestAnimationFrame(draw)
    }
    draw()
    const onVis=()=>{ if(document.hidden) cancelAnimationFrame(raf); else draw() }
    document.addEventListener('visibilitychange',onVis)
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener('resize',resize); document.removeEventListener('visibilitychange',onVis) }
  },[])

  const go = (id) => { setMenu(false); document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'}) }

  return (
    <div className="app">
      <canvas id="net-canvas" className="net-canvas" aria-hidden="true"></canvas>
      <nav className={`nav ${scrolled?'scrolled':''}`}>
        <div className="nav-brand">JJ Kunnankada</div>
        <button className="burger" onClick={()=>setMenu(!menu)} aria-label="menu">☰</button>
        <ul className={menu?'open':''}>
          {NAV.map(n=> <li key={n}><button onClick={()=>go(n)}>{n}</button></li>)}
        </ul>
      </nav>

      <section id="home" className="hero reveal">
        <div className="hero-grid">
          <div className="hero-text">
            <span className="eyebrow">Senior Cybersecurity Leader</span>
            <h1>Jackson Jos<br/>Kunnankada</h1>
            <p className="hero-sub">Cyber Risk Advisory | Transformation | Governance</p>
            <p className="hero-copy">Securing the digital enterprise. Strengthening trust. Enabling transformation.</p>
            <p className="hero-desc">14+ years of international experience helping organisations navigate complex cyber risks, strengthen security governance and transform their cybersecurity operating models.</p>
            <div className="hero-meta">
              <span>Zürich, Switzerland</span>
              <span>Senior Manager — Cybersecurity & Privacy, PwC Switzerland</span>
            </div>
            <div className="hero-cta">
              <a href="https://www.linkedin.com/in/jacksonjosk/" target="_blank" rel="noreferrer" className="btn-primary">LinkedIn</a>
              <button className="btn-ghost" onClick={()=>go('Contact')}>Contact</button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="globe">
              <svg viewBox="0 0 400 400" className="net-svg">
                <circle cx="200" cy="200" r="160" fill="none" stroke="#1e3a8a" stroke-width="1"/>
                <circle cx="200" cy="200" r="110" fill="none" stroke="#294968" stroke-width="1"/>
                <circle cx="200" cy="200" r="60" fill="none" stroke="#438cff" stroke-width="1"/>
                {[0,45,90,135,180,225,270,315].map((a,i)=>(
                  <g key={i}>
                    <line x1="200" y1="200" x2={200+160*Math.cos(a*Math.PI/180)} y2={200+160*Math.sin(a*Math.PI/180)} stroke="#294968" stroke-width="1"/>
                    <circle cx={200+160*Math.cos(a*Math.PI/180)} cy={200+160*Math.sin(a*Math.PI/180)} r="4" fill="#438cff" className="pulse"/>
                  </g>
                ))}
                <circle cx="200" cy="200" r="8" fill="#55d6d0" className="pulse"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section id="impact" className="impact reveal">
        <div className="container">
          <span className="eyebrow light">Career Impact</span>
          <div className="metrics">
            <div className="metric big"><span className="num"><Counter value={7} suffix="M" />£</span><span className="lab">Global TPRM operation led</span></div>
            <div className="metric big"><span className="num"><Counter value={800} suffix="%" /></span><span className="lab">Efficiency improvement via TPRM standardisation & automation</span></div>
            <div className="metric"><span className="num"><Counter value={27} /></span><span className="lab">Professionals managed</span></div>
            <div className="metric"><span className="num"><Counter value={14} suffix="+" /></span><span className="lab">Years of experience</span></div>
            <div className="metric"><span className="num"><Counter value={5} /></span><span className="lab">EY Client Impact Awards</span></div>
            <div className="metric"><span className="num">Top 10%</span><span className="lab">Performer at PwC</span></div>
          </div>
        </div>
      </section>

      <section id="about" className="about reveal">
        <div className="container two-col">
          <div>
            <span className="eyebrow">About</span>
            <h2>Executive profile</h2>
          </div>
          <div className="about-text">
            <p>Jackson is a senior international cyber risk leader with 14+ years across financial services, government and consulting. His career spans Switzerland and the United Kingdom, delivering cybersecurity transformation, governance and assurance for multinational organisations.</p>
            <p>Beginning in IT audit and information security, he progressed into global cyber risk advisory leadership — bridging cybersecurity strategy, enterprise risk management, regulatory compliance, technology transformation, operational execution and executive stakeholder management.</p>
            <p>He specialises in building governance frameworks and target operating models aligned with regulatory requirements, and in third-party cyber risk management that materially reduces supplier breaches and strengthens organisational cyber posture.</p>
          </div>
        </div>
      </section>

      <section id="experience" className="experience reveal">
        <div className="container">
          <span className="eyebrow light">Experience</span>
          <h2>Career trajectory</h2>
          <div className="timeline">
            {experience.map((e,i)=>(
              <div key={i} className="tl-item">
                <div className="tl-dot"/>
                <div className="tl-body">
                  <div className="tl-head">
                    <h3>{e.role}</h3>
                    <span className="tl-period">{e.period}</span>
                  </div>
                  <p className="tl-company">{e.company} · {e.location}</p>
                  <p>{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="expertise reveal">
        <div className="container">
          <span className="eyebrow">Expertise</span>
          <h2>Capability areas</h2>
          <div className="exp-grid">
            {expertise.map((e,i)=>(
              <div key={i} className="exp-card">
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="credentials" className="creds reveal">
        <div className="container">
          <span className="eyebrow light">Credentials</span>
          <h2>Certifications & education</h2>
          <div className="creds-grid">
            <div className="cred-block">
              <h3>Certifications</h3>
              <div className="cred-item"><strong>ISO/IEC 42001:2023</strong> AI Management System Lead Implementer<span>BSI · Nov 2024 · ENR-01600029</span></div>
              <div className="cred-item"><strong>ISO/IEC 27001:2022</strong> Information Security Management Systems Lead Implementer<span>BSI · Nov 2024 · ENR-01600033</span></div>
            </div>
            <div className="cred-block">
              <h3>Education</h3>
              <div className="cred-item"><strong>MSc Information Systems Engineering</strong><span>University of Manchester · 2008–2010</span></div>
              <div className="cred-item"><strong>BTech Electronics & Communication Engineering</strong><span>Allahabad Agricultural Institute · 2004–2008</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="leadership" className="leadership reveal">
        <div className="container">
          <span className="eyebrow">Leadership</span>
          <h2>Beyond the workplace</h2>
          <div className="lead-grid">
            {leadership.map((l,i)=>(
              <div key={i} className="lead-card">
                <h3>{l.role}</h3>
                <p className="lead-org">{l.org} · {l.period}</p>
                <p>{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="awards" className="awards reveal">
        <div className="container">
          <span className="eyebrow light">Recognition</span>
          <h2>Awards</h2>
          <ul className="award-list">
            <li><strong>Five EY Client Impact Awards</strong> — for exceptional client service across multiple engagements.</li>
            <li><strong>PwC Top 10% Performer</strong> — consistently ranked in the top 10% of performers.</li>
            <li><strong>Employee of the Month</strong> — RBS, February 2010.</li>
          </ul>
        </div>
      </section>

      <section id="contact" className="contact reveal">
        <div className="container">
          <h2>Let's strengthen the future of digital trust.</h2>
          <p>Zürich, Switzerland</p>
          <div className="hero-cta">
            <a href="https://www.linkedin.com/in/jacksonjosk/" target="_blank" rel="noreferrer" className="btn-primary">Connect on LinkedIn</a>
          </div>
        </div>
      </section>

      <footer>© {new Date().getFullYear()} Jackson Jos Kunnankada</footer>
    </div>
  )
}