import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
const Globe = lazy(() => import('./components/Globe.jsx'))
import './App.css'

const NAV = ['Home','About','Impact','Experience','Expertise','Frameworks','Credentials','Leadership','Contact']
const experience = [
  { company:'PwC Switzerland', role:'Senior Manager, Cybersecurity and Privacy', period:'Apr 2025 – Present', location:'Zurich, Switzerland', desc:'Senior Manager leading cybersecurity and privacy engagements.' },
  { company:'PwC UK', role:'Senior Manager, Supply Chain Cybersecurity Lead', period:'Nov 2022 – Jul 2024', location:'Greater Manchester, UK', desc:'Governance, team management and delivery of cyber assurance and transformation projects.' },
  { company:'PwC UK', role:'Senior Manager, Global Cyber TPRM Managed Services Leader', period:'Aug 2017 – Nov 2022', location:'London / Manchester, UK', desc:'Led a £7M global TPRM operation with 27 professionals; 800% efficiency improvement.' },
  { company:'Barclays', role:'Assistant VP – Global Information Security', period:'Nov 2015 – Aug 2017', location:'London, UK', desc:'Designed global cybersecurity assurance program.' },
  { company:'EY', role:'Senior Consultant – Cyber Security & Resilience', period:'Dec 2012 – Nov 2015', location:'London, UK', desc:'Cybersecurity transformations across multiple sectors.' },
  { company:'Aviva', role:'IT Auditor', period:'Nov 2011 – Nov 2012', location:'London / Norwich, UK', desc:'IT and business-led audits.' },
  { company:'NatWest Group', role:'Accounts Officer', period:'Nov 2010 – Oct 2011', location:'Manchester, UK', desc:'Banking operations.' },
]
const expertise = [
  'Cyber Risk Advisory','Supply Chain Cybersecurity','Third-Party Risk Management','Information Security Governance',
  'Cloud Security','Regulatory Compliance','Cybersecurity Transformation','AI Governance'
]
const frameworks = ['ISO 27001','ISO 42001','NIST','GDPR','EBA','PRA','MAS','NIS 2']

const fadeUp = { hidden:{opacity:0,y:40}, show:{opacity:1,y:0,transition:{duration:.8}} }

function Counter({ value, suffix='' }) {
  const [n,setN]=useState(0)
  const ref=useRef(null)
  useEffect(()=>{
    const el=ref.current; if(!el) return
    const obs=new IntersectionObserver(([e])=>{
      if(e.isIntersecting){
        const target=parseFloat(value); let start=null
        const step=(ts)=>{ if(!start)start=ts; const p=Math.min((ts-start)/1400,1); setN(Math.round(target*p*10)/10); if(p<1) requestAnimationFrame(step) }
        requestAnimationFrame(step); obs.disconnect()
      }
    },{threshold:.4})
    obs.observe(el); return ()=>obs.disconnect()
  },[value])
  return <span ref={ref}>{n}{suffix}</span>
}

export default function App() {
  const [scrolled,setScrolled]=useState(false)
  const [menu,setMenu]=useState(false)
  useEffect(()=>{ const onScroll=()=>setScrolled(window.scrollY>40); window.addEventListener('scroll',onScroll); return()=>window.removeEventListener('scroll',onScroll) },[])
  const go=(id)=>{ setMenu(false); document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'}) }

  return (
    <div className="app">
      <nav className={`nav ${scrolled?'scrolled':''}`}>
        <div className="nav-brand">JJ Kunnankada</div>
        <button className="burger" onClick={()=>setMenu(!menu)} aria-label="menu">☰</button>
        <ul className={menu?'open':''}>
          {NAV.map(n=><li key={n}><button onClick={()=>go(n)}>{n}</button></li>)}
        </ul>
        <a href="https://www.linkedin.com/in/jacksonjosk/" target="_blank" rel="noreferrer" className="nav-cta">Connect</a>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-globe"><Suspense fallback={null}><Globe/></Suspense></div>
        <div className="hero-content">
          <motion.span className="eyebrow" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.2}}>Senior Cybersecurity Leader</motion.span>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.4,duration:.9}}>
            JACKSON JOS<br/>KUNNANKADA
          </motion.h1>
          <motion.p className="hero-sub" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}>CYBER RISK ADVISORY / TRANSFORMATION / DIGITAL TRUST</motion.p>
          <motion.p className="hero-statement" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.9}}>"Securing the digital enterprise.<br/>Strengthening trust.<br/>Enabling transformation."</motion.p>
          <motion.p className="hero-desc" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.1}}>14+ years navigating complex cyber risks, building security governance frameworks and leading enterprise cybersecurity transformations across international markets.</motion.p>
          <motion.div className="hero-meta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.3}}>
            <span>ZÜRICH, SWITZERLAND</span>
            <span>CURRENTLY: SENIOR MANAGER — CYBERSECURITY & PRIVACY, PwC SWITZERLAND</span>
          </motion.div>
          <motion.div className="hero-cta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.5}}>
            <a href="https://www.linkedin.com/in/jacksonjosk/" target="_blank" rel="noreferrer" className="btn-primary">LinkedIn</a>
            <button className="btn-ghost" onClick={()=>go('Contact')}>Contact</button>
          </motion.div>
        </div>
        <div className="scroll-ind">Scroll</div>
      </section>

      {/* IMPACT */}
      <motion.section id="impact" className="impact" initial="hidden" whileInView="show" viewport={{once:true,amount:.3}} variants={fadeUp}>
        <div className="container">
          <span className="eyebrow light">Global Impact</span>
          <div className="metrics">
            <div className="metric big"><span className="num"><Counter value={7} suffix="M" />£</span><span className="lab">Global TPRM operation led</span></div>
            <div className="metric big accent"><span className="num"><Counter value={800} suffix="%" /></span><span className="lab">Efficiency improvement via TPRM standardisation & automation</span></div>
            <div className="metric"><span className="num"><Counter value={27} /></span><span className="lab">Professionals managed</span></div>
            <div className="metric"><span className="num"><Counter value={14} suffix="+" /></span><span className="lab">Years of experience</span></div>
            <div className="metric"><span className="num"><Counter value={5} /></span><span className="lab">EY Client Impact Awards</span></div>
            <div className="metric"><span className="num">Top 10%</span><span className="lab">PwC performer ranking</span></div>
          </div>
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section id="about" className="about" initial="hidden" whileInView="show" viewport={{once:true,amount:.3}} variants={fadeUp}>
        <div className="container two-col">
          <div>
            <span className="eyebrow">About</span>
            <h2>The Architecture of Digital Trust</h2>
          </div>
          <div className="about-text">
            <p>Jackson is a senior international cyber risk leader with 14+ years across financial services, government and consulting, spanning Switzerland and the United Kingdom.</p>
            <p>From IT audit and information security into global cyber risk advisory leadership — bridging cybersecurity strategy, enterprise risk management, regulatory compliance, technology transformation, operational execution and executive stakeholder management.</p>
            <p>He builds governance frameworks and target operating models aligned with regulatory requirements, and leads third-party cyber risk management that materially reduces supplier breaches and strengthens organisational cyber posture.</p>
          </div>
        </div>
      </motion.section>

      {/* EXPERIENCE */}
      <motion.section id="experience" className="experience" initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fadeUp}>
        <div className="container">
          <span className="eyebrow light">Experience</span>
          <h2>Career Journey</h2>
          <div className="timeline">
            {experience.map((e,i)=>(
              <motion.div key={i} className="tl-item" initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.1}}>
                <div className="tl-dot"/>
                <div className="tl-body">
                  <div className="tl-head">
                    <h3>{e.role}</h3>
                    <span className="tl-period">{e.period}</span>
                  </div>
                  <p className="tl-company">{e.company} · {e.location}</p>
                  <p>{e.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* EXPERTISE */}
      <motion.section id="expertise" className="expertise" initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fadeUp}>
        <div className="container">
          <span className="eyebrow">Expertise</span>
          <h2>The Cybersecurity Ecosystem</h2>
          <div className="exp-grid">
            {expertise.map((e,i)=>(
              <motion.div key={i} className="exp-card" whileHover={{y:-4,borderColor:'#367BFF'}} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}>
                <h3>{e}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FRAMEWORKS */}
      <motion.section id="frameworks" className="frameworks" initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fadeUp}>
        <div className="container">
          <span className="eyebrow light">Governance</span>
          <h2>Frameworks & Regulation</h2>
          <div className="fw-grid">
            {frameworks.map((f,i)=>(
              <motion.div key={i} className="fw-item" whileHover={{scale:1.05}} initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{delay:i*.08}}>
                {f}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CREDENTIALS */}
      <motion.section id="credentials" className="creds" initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fadeUp}>
        <div className="container">
          <span className="eyebrow">Credentials</span>
          <h2>Certifications & Education</h2>
          <div className="creds-grid">
            <div className="cred-block">
              <h3>Certifications</h3>
              <div className="cred-item"><strong>ISO/IEC 42001:2023</strong> AI Management System Lead Implementer<span>BSI · Nov 2024</span></div>
              <div className="cred-item"><strong>ISO/IEC 27001:2022</strong> ISMS Lead Implementer<span>BSI · Nov 2024</span></div>
            </div>
            <div className="cred-block">
              <h3>Education</h3>
              <div className="cred-item"><strong>MSc Information Systems Engineering</strong><span>University of Manchester · 2008–2010</span></div>
              <div className="cred-item"><strong>BTech Electronics & Communication Engineering</strong><span>Allahabad Agricultural Institute · 2004–2008</span></div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* LEADERSHIP */}
      <motion.section id="leadership" className="leadership" initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fadeUp}>
        <div className="container">
          <span className="eyebrow">Leadership</span>
          <h2>Beyond the Workplace</h2>
          <div className="lead-grid">
            {[
              {role:'Guest Speaker, Gold Mentor & Career Coach',org:'University of Manchester',period:'Sep 2014 – Present',desc:'Mentoring students and alumni; 100% mentees placed in graduate roles.'},
              {role:'Business Coach',org:'EY Foundation Accelerate',period:'Apr 2015 – Jan 2016',desc:'Coached young social entrepreneurs.'},
              {role:'STEM Ambassador',org:'MOSI Manchester',period:'2008 – 2011',desc:'Career talks and STEM clubs.'},
            ].map((l,i)=>(
              <motion.div key={i} className="lead-card" whileHover={{y:-4}} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}>
                <h3>{l.role}</h3>
                <p className="lead-org">{l.org} · {l.period}</p>
                <p>{l.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* AWARDS */}
      <motion.section id="awards" className="awards" initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fadeUp}>
        <div className="container">
          <span className="eyebrow light">Recognition</span>
          <h2>Awards & Recognition</h2>
          <div className="awards-grid">
            <div className="award-card">
              <span className="award-num">05</span>
              <h3>EY Client Impact Awards</h3>
              <p>Exceptional client service across multiple engagements.</p>
            </div>
            <div className="award-card">
              <span className="award-num">Top 10%</span>
              <h3>PwC Performer Ranking</h3>
              <p>Consistently ranked in the top 10% of performers.</p>
            </div>
            <div className="award-card">
              <span className="award-num">2010</span>
              <h3>Employee of the Month</h3>
              <p>RBS · February 2010.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section id="contact" className="contact" initial="hidden" whileInView="show" viewport={{once:true,amount:.3}} variants={fadeUp}>
        <div className="container contact-inner">
          <span className="eyebrow light">Contact</span>
          <h2>THE FUTURE IS DIGITAL.<br/>TRUST IS EVERYTHING.</h2>
          <p className="contact-sub">Let's build a more resilient digital world.</p>
          <div className="contact-actions">
            <a href="https://www.linkedin.com/in/jacksonjosk/" target="_blank" rel="noreferrer" className="btn-primary">Connect on LinkedIn</a>
          </div>
          <p className="contact-loc">Zürich, Switzerland</p>
        </div>
      </motion.section>

      <footer>© {new Date().getFullYear()} Jackson Jos Kunnankada</footer>
    </div>
  )
}