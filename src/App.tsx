import { useState } from 'react'
import type React from 'react'
import { supabase } from './lib/supabase'
import SitePhoto from './components/SitePhoto'
import SocialLinks from './components/SocialLinks'
import HomepageCollections from './components/HomepageCollections'
import TrustBar from './components/TrustBar'
import { ArrowRight, ArrowUpRight, BookOpen, HeartHandshake, Menu, ShieldCheck, Sprout, UsersRound, X, Leaf, Mail } from 'lucide-react'

const pathways = [
  { icon: BookOpen, title: 'I want to understand', text: 'Explore clear, friendly information about mental health and wellbeing.', link: 'Explore the knowledge centre', tone: 'lavender' },
  { icon: HeartHandshake, title: 'I need support', text: 'Find guidance, practical tools and pathways to professional help.', link: 'Visit the support corner', tone: 'sage' },
  { icon: UsersRound, title: 'I want connection', text: 'Discover supportive spaces where listening and understanding come first.', link: 'Explore community', tone: 'cream' },
  { icon: Sprout, title: 'I need hope', text: 'Read encouraging stories and discover ways to keep moving forward.', link: 'Stories of hope', tone: 'rose' },
]


function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [signup, setSignup] = useState('')
  const [sending, setSending] = useState(false)

  async function subscribe(e: React.FormEvent) {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setSignup('')
    const result = supabase ? await supabase.from('newsletter_subscribers').insert({ email: email.trim().toLowerCase() }) : null
    // 23505 means the address is already on the list.
    if (result && (!result.error || result.error.code === '23505')) { setSignup('Thank you. You are on our list.'); setEmail('') }
    else setSignup('We could not save your email. Please try again later.')
    setSending(false)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header" onMouseLeave={closeMenu}>
        <a className="brand" href="#home" aria-label="Mind Your Mind home" onClick={closeMenu}>
          <span className="brand-mark"><Leaf size={22} strokeWidth={2.2} /></span>
          <span className="brand-copy"><strong>mind your mind</strong><small>HEAL · GROW · THRIVE</small></span>
        </a>
        <button className="mobile-menu desktop-explore-toggle" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span>{menuOpen ? 'Close' : 'Explore'}</span>{menuOpen ? <X size={17} /> : <Menu size={17} />}
        </button>
        <nav id="primary-navigation" aria-label="Main navigation" className={menuOpen ? 'main-nav open' : 'main-nav'}>
          <div className="nav-group"><strong>Learn</strong>
            <a href="/knowledge" onClick={closeMenu}>Knowledge centre</a>
            <a href="/therapy-types" onClick={closeMenu}>Therapy & treatment types</a>
            <a href="/answers" onClick={closeMenu}>Answers</a>
            <a href="/featured-reads" onClick={closeMenu}>Featured reads</a>
            <a href="/mental-health-tests" onClick={closeMenu}>Mental health tests</a>
          </div>
          <div className="nav-group"><strong>Get help</strong>
            <a href="/urgent-help" onClick={closeMenu}>Urgent help</a>
            <a href="/support" onClick={closeMenu}>Support corner</a>
            <a href="/directory" onClick={closeMenu}>Find professional help</a>
            <a href="/check-in" onClick={closeMenu}>Wellbeing check-in</a>
          </div>
          <div className="nav-group"><strong>Community</strong>
            <a href="/community" onClick={closeMenu}>Community</a>
            <a href="/stories" onClick={closeMenu}>Stories of Hope</a>
            <a href="/faith" onClick={closeMenu}>Faith & wellbeing</a>
          </div>
          <div className="nav-group"><strong>About</strong>
            <a href="/about" onClick={closeMenu}>About us</a>
            <a href="/contact" onClick={closeMenu}>Contact</a>
          </div>
        </nav>
        <a className="header-cta" href="/support">Find support <ArrowUpRight size={16} /></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A safe space to begin again</div>
            <h1>Your mind matters.<br /><em>Your story matters.</em><br />You matter.</h1>
            <p className="hero-lead">Whatever you are going through, you do not have to go through it alone. Find understanding, support and hope — one step at a time.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/support">I need support <ArrowRight size={17} /></a>
              
            </div>
            <p className="hero-sub-link">Not sure where to start? <a href="/check-in">Take a short wellbeing check-in</a></p>
            <div className="hero-note"><span className="note-icon"><ShieldCheck size={17} /></span><span>A welcoming space built on compassion, dignity and respect.</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap">
              <SitePhoto slot="home.hero" alt="People sharing a moment of connection" fallbackUrl="https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/juozfl3ypzoanrz9eptf" loading="eager" />
              <div className="image-wash" />
            </div>
          </div>
        </section>

        <TrustBar />

        <section className="pathways section-wrap" id="support">
          <div className="section-heading centered">
            <span className="eyebrow">START WHERE YOU ARE</span>
            <h2>What brings you here today?</h2>
            <p>There is no right or wrong place to begin. Choose what feels closest to what you need right now.</p>
          </div>
          <div className="pathway-grid">
            {pathways.map((item) => {
              const Icon = item.icon
              return <a className="pathway-card" href={item.title === "I want to understand" ? "/knowledge" : item.title === "I need support" ? "/support" : item.title === "I want connection" ? "/community" : "/stories"} key={item.title}>
                <span className={`pathway-icon ${item.tone}`}><Icon size={23} /></span>
                <h3>{item.title}</h3><p>{item.text}</p>
                <span className="text-link">{item.link} <ArrowUpRight size={15} /></span>
              </a>
            })}
          </div>
        </section>

        <HomepageCollections />

        <section className="home-pair section-wrap" id="stories">
          <article><SitePhoto slot="home.stories.featured" alt="People sharing experiences" optional /><h2>Stories of Hope</h2><p>Experiences shared with care and permission.</p><a className="button button-primary" href="/stories">Read stories</a></article>
          <article><SitePhoto slot="home.community.primary" alt="People gathered together" optional /><h2>Community</h2><p>A place to listen, learn and encourage one another.</p><a className="button button-primary" href="/community">Discover our community</a></article>
        </section>

        <aside className="home-strip section-wrap"><p><strong>Need a next step?</strong> Asking for help is a sign of courage.</p><a href="/directory">Find support options</a></aside>
        <aside className="home-strip section-wrap" id="faith"><p><strong>Faith and wellbeing.</strong> We make room for faith as part of healing.</p><a href="/faith">Learn more</a></aside>

        <section className="newsletter-section" id="contact">
          <div className="newsletter-inner">
            <span className="newsletter-icon"><Mail size={22} /></span>
            <span className="eyebrow">A LITTLE HOPE IN YOUR INBOX</span>
            <h2>Gentle reminders for the journey.</h2>
            <p>Thoughtful resources, encouraging words and updates from Mind Your Mind.</p>
            <form className="newsletter-form" onSubmit={subscribe}>
              <input type="email" required placeholder="Your email address" aria-label="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit">Stay connected <ArrowRight size={16} /></button>
            </form>
            {signup && <p className="success-message" role="status">{signup}</p>}
            <small>We only use your email for Mind Your Mind updates. You can ask us to remove it.</small>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="about">
        <div className="footer-main section-wrap">
          <div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark"><Leaf size={22} /></span><span className="brand-copy"><strong>mind your mind</strong><small>HEAL · GROW · THRIVE</small></span></a><p>Creating safe spaces for healing, growth and restoration.</p><SocialLinks /></div>
          <div className="footer-links"><strong>Explore</strong><a href="/knowledge">Mental health</a><a href="/support">Support corner</a><a href="/community">Community</a><a href="/faith">Faith & wellbeing</a></div>
          <div className="footer-links"><strong>Mind Your Mind</strong><a href="/about">Our story</a><a href="/stories">Stories of Hope</a><a href="/contact">Contact us</a><a href="/ask">Ask a question</a><a href="/directory">Find professional help</a></div>
          <div className="footer-note"><span className="footer-heart"><HeartHandshake size={20} /></span><strong>You matter.</strong><p>Your mental health matters. Your healing matters. You matter.</p></div>
        </div>
        <div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} Mind Your Mind. All rights reserved.</span><div><a href="/privacy">Privacy</a><a href="/safety">Safety & guidelines</a><a href="/disclaimer">Disclaimer</a></div></div>
        <div className="disclaimer">Mind Your Mind provides educational information and support pathways. Website content is not a diagnosis or a substitute for professional care. If you are in immediate danger, contact local emergency services or a trusted professional.</div>
      </footer>
    </div>
  )
}

export default App
