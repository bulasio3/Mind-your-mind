import { useState } from 'react'
import SitePhoto from './components/SitePhoto'
import {
  ArrowRight, ArrowUpRight, BookOpen, HeartHandshake, Menu, MessageCircle,
  ShieldCheck, Sparkles, Sprout, UsersRound, X, Brain, HandHeart, Leaf,
  ChevronRight, Mail, Instagram, Facebook
} from 'lucide-react'

const pathways = [
  { icon: BookOpen, title: 'I want to understand', text: 'Explore clear, friendly information about mental health and wellbeing.', link: 'Explore the knowledge centre', tone: 'lavender' },
  { icon: HeartHandshake, title: 'I need support', text: 'Find guidance, practical tools and pathways to professional help.', link: 'Visit the support corner', tone: 'sage' },
  { icon: UsersRound, title: 'I want connection', text: 'Discover supportive spaces where listening and understanding come first.', link: 'Explore community', tone: 'cream' },
  { icon: Sprout, title: 'I need hope', text: 'Read encouraging stories and discover ways to keep moving forward.', link: 'Stories of hope', tone: 'rose' },
]

const topics = [
  { title: 'Understanding emotions', desc: 'Make sense of what you feel, without judgement.', icon: Brain },
  { title: 'Anxiety & stress', desc: 'Learn about worry, panic and finding steadier ground.', icon: Sparkles },
  { title: 'Relationships & family', desc: 'Explore connection, communication and healthy boundaries.', icon: UsersRound },
  { title: 'Children & young people', desc: 'Helpful guidance for growing minds and caring adults.', icon: Sprout },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header" onMouseLeave={closeMenu}>
        <a className="brand" href="#home" aria-label="Mind Your Mind home" onClick={closeMenu}>
          <span className="brand-mark"><Leaf size={22} strokeWidth={2.2} /></span>
          <span className="brand-copy"><strong>mind your mind</strong><small>HEAL · GROW · THRIVE</small></span>
        </a>
        <button className="mobile-menu desktop-explore-toggle" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)} onMouseEnter={() => setMenuOpen(true)} onFocus={() => setMenuOpen(true)}>
          <span>{menuOpen ? 'Close' : 'Explore'}</span>{menuOpen ? <X size={17} /> : <Menu size={17} />}
        </button>
        <nav id="primary-navigation" aria-label="Main navigation" className={menuOpen ? 'main-nav open' : 'main-nav'}>
          <a href="/knowledge" onClick={closeMenu}>Knowledge centre</a>
          <a href="/answers" onClick={closeMenu}>Answers</a>
          <a href="/check-in" onClick={closeMenu}>Wellbeing check-in</a>
          <a href="/support" onClick={closeMenu}>Support corner</a>
          <a href="/stories" onClick={closeMenu}>Stories of Hope</a>
          <a href="/community" onClick={closeMenu}>Community</a>
          <a href="/faith" onClick={closeMenu}>Faith & wellbeing</a>
          <a href="/directory" onClick={closeMenu}>Find professional help</a>
          <a href="/about" onClick={closeMenu}>About us</a>
          <a href="/contact" onClick={closeMenu}>Contact</a>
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
              <a className="button button-primary" href="/knowledge">Explore mental health <ArrowRight size={17} /></a>
              <a className="button button-secondary" href="/check-in">Take a wellbeing check-in</a>
              <a className="button button-secondary" href="/support">I need support</a>
            </div>
            <div className="hero-note"><span className="note-icon"><ShieldCheck size={17} /></span><span>A welcoming space built on compassion, dignity and respect.</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap">
              <SitePhoto slot="home.hero" alt="People sharing a moment of connection" fallbackUrl="https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/juozfl3ypzoanrz9eptf" loading="eager" />
              <div className="image-wash" />
            </div>
            <div className="floating-note note-bottom"><span className="floating-icon sage-icon"><Sprout size={20} /></span><span><strong>Room to grow</strong><small>Healing happens one step at a time.</small></span></div>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          </div>
          <div className="hero-side-label">HEALING · CONNECTION · HOPE</div>
        </section>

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

        <section className="knowledge-section" id="explore">
          <div className="knowledge-inner section-wrap">
            <div className="knowledge-intro">
              <span className="eyebrow">KNOWLEDGE WITHOUT JUDGEMENT</span>
              <h2>Understanding is<br /><em>a powerful first step.</em></h2>
              <p>Mental health is part of being human. Explore trustworthy, easy-to-understand information that helps you make sense of your experiences and support the people around you.</p>
              <a className="button button-dark" href="/knowledge">Explore the knowledge centre <ArrowRight size={17} /></a>
              <div className="knowledge-stamp"><BookOpen size={20} /><span>Learn at your own pace.<br /><strong>Come as you are.</strong></span></div>
            </div>
            <div className="topic-list" id="topics">
              {topics.map((topic, index) => {
                const Icon = topic.icon
                return <a href="/knowledge" className="topic-row" key={topic.title}>
                  <span className="topic-number">0{index + 1}</span>
                  <span className="topic-icon"><Icon size={21} /></span>
                  <span className="topic-copy"><strong>{topic.title}</strong><small>{topic.desc}</small></span>
                  <ChevronRight size={19} className="topic-arrow" />
                </a>
              })}
              <a className="all-topics" href="/knowledge">Browse all topics <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="community-section section-wrap" id="community">
          <div className="community-art">
            <div className="community-photo photo-one"><SitePhoto slot="home.community.primary" alt="Friends spending time together outdoors" fallbackUrl="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=85" /></div>
            <div className="community-photo photo-two"><SitePhoto slot="home.community.secondary" alt="A small group having a supportive conversation" fallbackUrl="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=600&q=85" /></div>
            <div className="community-quote"><span>“</span><p>Sometimes the bravest thing is allowing someone to stand beside you.</p></div>
            <span className="art-sparkle sparkle-a">✳</span><span className="art-sparkle sparkle-b">✳</span>
          </div>
          <div className="community-copy">
            <span className="eyebrow">CONNECTION CHANGES THINGS</span>
            <h2>You don't have to<br /><em>figure it all out alone.</em></h2>
            <p>Being heard can make a difference. We are building supportive, carefully guided spaces where people can connect, share encouragement and feel less alone.</p>
            <div className="community-points"><div><span><UsersRound size={18} /></span><p><strong>Supportive circles</strong><small>Find connection around shared experiences.</small></p></div><div><span><MessageCircle size={18} /></span><p><strong>A listening space</strong><small>Ask questions and be met with care.</small></p></div></div>
            <a className="button button-primary" href="/community">Discover our community <ArrowRight size={17} /></a>
            <small className="safety-caption"><ShieldCheck size={14} /> Community spaces are guided by safety and respect.</small>
          </div>
        </section>

        <section className="stories-preview section-wrap" id="stories">
          <div className="stories-preview-copy">
            <span className="eyebrow">REAL EXPERIENCES · SHARED WITH CARE</span>
            <h2>Every journey deserves<br /><em>to be heard.</em></h2>
            <p>Stories can remind us that healing is not always a straight line, and that none of us has to face life's difficult moments alone. Explore reflections and experiences shared with care and permission.</p>
            <a className="button button-primary" href="/stories">Explore Stories of Hope <ArrowRight size={17} /></a>
            <small className="stories-privacy"><ShieldCheck size={14} /> Every story is shared with respect for the person behind it.</small>
          </div>
          <div className="stories-preview-visual">
            <SitePhoto slot="home.stories.featured" alt="A supportive moment of connection between friends" fallbackUrl="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85" />
            <div className="stories-preview-note"><span><HeartHandshake size={19} /></span><div><strong>There is strength in sharing</strong><small>Read with an open heart. Share only when you feel ready.</small></div></div>
          </div>
        </section>


        <section className="home-answers-section section-wrap" id="answers">
          <div className="home-answers-heading"><div><span className="eyebrow">REAL QUESTIONS · THOUGHTFUL RESPONSES</span><h2>It is okay to have questions.</h2><p>Explore clear, compassionate answers to questions about mental health, relationships and everyday life.</p></div><a className="text-link" href="/answers">Explore all answers <ArrowUpRight size={16}/></a></div>
          <div className="home-answer-grid">
            <a href="/answers/why-feel-overwhelmed"><span>STRESS & EVERYDAY WELLBEING</span><strong>Why can I feel overwhelmed even when nothing seems wrong?</strong><small>Understand how pressures can build up and what small steps may help.</small><b>Read answers <ArrowRight size={14}/></b></a>
            <a href="/answers/support-a-friend-going-through-difficult-time"><span>RELATIONSHIPS & SUPPORT</span><strong>How can I support a friend who is going through a difficult time?</strong><small>Learn how to listen, offer practical help and respect boundaries.</small><b>Read answers <ArrowRight size={14}/></b></a>
            <a href="/answers/difference-between-stress-and-anxiety"><span>ANXIETY & MOOD</span><strong>What is the difference between stress and anxiety?</strong><small>Explore two experiences that can overlap but are not exactly the same.</small><b>Read answers <ArrowRight size={14}/></b></a>
          </div>
        </section>
        <section className="support-banner">
          <div className="support-banner-inner">
            <div><span className="eyebrow light-eyebrow">WHEN YOU NEED A NEXT STEP</span><h2>Asking for help is<br /><em>a sign of courage.</em></h2><p>Find practical guidance and pathways to appropriate support. You deserve care that respects your needs and your circumstances.</p></div>
            <a className="button button-light" href="/directory">Find support options <ArrowRight size={17} /></a>
            <div className="banner-leaf"><HandHeart size={120} strokeWidth={0.8} /></div>
          </div>
        </section>

        <section className="faith-section section-wrap" id="faith">
          <div className="faith-copy"><span className="eyebrow">FAITH, HOPE & INNER STRENGTH</span><h2>Faith can be part<br />of your <em>healing journey.</em></h2><p>For many people, spirituality is a source of comfort, meaning and resilience. We make room for faith while recognising that professional mental health support matters too.</p><a className="text-link" href="/faith">Explore faith & wellbeing <ArrowUpRight size={16} /></a></div>
          <div className="faith-visual"><div className="faith-circle"><Sparkles size={34} /><span>Hope<br />is welcome<br />here.</span></div><span className="faith-leaf leaf-left">✳</span><span className="faith-leaf leaf-right">✳</span></div>
        </section>

        <section className="newsletter-section" id="contact">
          <div className="newsletter-inner">
            <span className="newsletter-icon"><Mail size={22} /></span>
            <span className="eyebrow">A LITTLE HOPE IN YOUR INBOX</span>
            <h2>Gentle reminders for the journey.</h2>
            <p>Thoughtful resources, encouraging words and updates from Mind Your Mind.</p>
            <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); setSubscribed(true) }}>
              <input type="email" required placeholder="Your email address" aria-label="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit">Stay connected <ArrowRight size={16} /></button>
            </form>
            {subscribed && <p className="success-message" role="status">Thank you. Newsletter sign-up will be connected when the platform backend is ready.</p>}
            <small>We respect your privacy. You can unsubscribe at any time.</small>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="about">
        <div className="footer-main section-wrap">
          <div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark"><Leaf size={22} /></span><span className="brand-copy"><strong>mind your mind</strong><small>HEAL · GROW · THRIVE</small></span></a><p>Creating safe spaces for healing, growth and restoration.</p><div className="social-links"><a href="#contact" aria-label="Instagram"><Instagram size={17} /></a><a href="#contact" aria-label="Facebook"><Facebook size={17} /></a></div></div>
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
