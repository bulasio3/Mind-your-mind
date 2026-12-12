import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Brain, HeartHandshake,
  ShieldCheck, UsersRound, Sprout, MessageCircle, HandHeart, Mail,
  LockKeyhole, Leaf, Heart, Sparkles
} from 'lucide-react'

import { useState } from 'react'
import SitePhoto from '../components/SitePhoto'
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

type PageKey = 'check-in' | 'knowledge' | 'support' | 'community' | 'faith' | 'about' | 'contact' | 'ask' | 'directory' | 'resources' | 'privacy' | 'safety' | 'disclaimer'

const pageContent: Record<PageKey, { eyebrow: string; title: string; intro: string }> = {
  'check-in': { eyebrow: 'A MOMENT FOR YOU', title: 'Pause and check in with yourself.', intro: 'A gentle reflection to help you notice what you may need today. There are no scores, labels or diagnoses, and your answers stay in this page.' },
  knowledge: { eyebrow: 'THE KNOWLEDGE CENTRE', title: 'Understanding mental health starts with a conversation.', intro: 'Explore clear, respectful information about emotional wellbeing, mental health conditions and ways to support yourself or someone you care about.' },
  support: { eyebrow: 'SUPPORT CORNER', title: 'You do not have to work everything out alone.', intro: 'Find gentle first steps, practical ways to care for yourself and guidance on when and how to seek professional support.' },
  community: { eyebrow: 'CONNECTION & BELONGING', title: 'A place to feel heard, respected and less alone.', intro: 'We believe supportive connection matters. Our community spaces are being developed carefully, with wellbeing, privacy and safeguarding at the centre.' },
  faith: { eyebrow: 'FAITH, HOPE & WELLBEING', title: 'Your faith and your wellbeing can belong in the same conversation.', intro: 'Spirituality can be a source of meaning, comfort and resilience. It can sit alongside professional mental health care, never as a replacement for it.' },
  about: { eyebrow: 'ABOUT MIND YOUR MIND', title: 'Creating safe spaces for healing, growth and restoration.', intro: 'Mind Your Mind is a welcoming mental-health education and psychosocial support initiative shaped around dignity, understanding and hope.' },
  contact: { eyebrow: 'GET IN TOUCH', title: 'There is room for your voice here.', intro: 'Reach out with general questions, partnership enquiries or feedback about the website. Please do not use this page to request emergency or clinical care.' },
  ask: { eyebrow: 'ASK MIND YOUR MIND', title: 'It is okay to have questions.', intro: 'We want to make reliable mental-health information easier to access. Questions will be reviewed before educational responses are shared.' },
  directory: { eyebrow: 'FIND PROFESSIONAL SUPPORT', title: 'Getting the right support can be an important next step.', intro: 'Professional support may include counselling, psychology, psychiatry, addiction services and community-based psychosocial care.' },
  resources: { eyebrow: 'TOOLS & RESOURCES', title: 'Small, practical steps can support your wellbeing.', intro: 'Explore simple reflection prompts and everyday wellbeing practices. Use what feels helpful and leave what does not.' },
  privacy: { eyebrow: 'YOUR PRIVACY', title: 'Your information deserves care.', intro: 'We aim to collect only what is needed, explain how information is used and treat personal information with respect.' },
  safety: { eyebrow: 'COMMUNITY SAFETY', title: 'Care, dignity and safety come first.', intro: 'Our approach is grounded in respect, informed choice, clear boundaries and responsible moderation.' },
  disclaimer: { eyebrow: 'IMPORTANT INFORMATION', title: 'Information is not the same as individual care.', intro: 'Mind Your Mind shares educational information and support pathways. The website does not diagnose, treat or replace qualified professional care.' },
}

const topics = [
  { title: 'Emotions & everyday wellbeing', desc: 'Understand feelings, stress, grief, sleep and self-esteem.', icon: Heart, overview: 'Emotional wellbeing includes how we understand, express and respond to feelings. Difficult emotions are part of being human; they do not automatically mean that someone has a mental health condition.', signs: 'You may notice persistent worry, sadness, irritability, low motivation, changes in sleep or appetite, difficulty concentrating, or feeling overwhelmed. These experiences can have many causes.', factors: 'Life events, relationships, physical health, sleep, financial pressure, trauma, social support and biology can all influence wellbeing.', support: 'Gentle routines, connection with trusted people, problem-solving and professional support can help. A counsellor or health professional can help when difficulties persist or interfere with daily life.' },
  { title: 'Anxiety & mood', desc: 'Learn about anxiety, depression and changes in mood.', icon: Brain, overview: 'Anxiety involves fear or worry that can feel difficult to manage. Mood conditions affect a person’s emotional state over time. Everyone experiences worry or sadness sometimes; duration, intensity and impact matter.', signs: 'Possible experiences include racing thoughts, panic sensations, avoidance, persistent sadness, loss of interest, changes in energy, sleep or appetite, and difficulty with everyday tasks. Some mood conditions involve periods of unusually elevated or irritable mood.', factors: 'A combination of biological, psychological and social factors may contribute. Stressful experiences, family history, physical health and substance use can also play a role.', support: 'A qualified professional can discuss assessment and options such as talking therapies, practical support and, when appropriate, medication prescribed and monitored by a clinician.' },
  { title: 'Psychosis & related experiences', desc: 'Compassionate information about changes in perception and thinking.', icon: Sparkles, overview: 'Psychosis describes experiences in which a person may have difficulty distinguishing what is real, such as hearing or seeing things others do not, or holding beliefs that others do not share. It is an experience that deserves care, not blame.', signs: 'Experiences can include hearing voices, unusual or strongly held beliefs, confused thoughts or speech, withdrawal, disrupted sleep or changes in functioning. Experiences differ from person to person.', factors: 'There can be many contributing factors, including mental or physical health conditions, severe stress, sleep disruption and substance use. Only a qualified professional can assess the cause.', support: 'Prompt professional assessment is important, especially when experiences are new or worsening. Speak calmly, avoid arguing about beliefs, reduce stress where possible and support access to health care.' },
  { title: 'Neurodevelopment & childhood', desc: 'Explore development, learning, attention and support for caregivers.', icon: Sprout, overview: 'Children develop in different ways and at different rates. Neurodevelopmental differences can influence communication, attention, learning, movement, behaviour and social interaction.', signs: 'A child may have persistent differences in attention, activity, communication, learning, sensory experiences or social interaction. A single behaviour or school difficulty does not establish a diagnosis.', factors: 'Development is shaped by many influences. Some neurodevelopmental conditions have genetic and biological contributions; environment and access to support also affect everyday experiences.', support: 'Listen to the child, work with caregivers and teachers, and seek assessment from an appropriately qualified child-health or developmental professional when concerns persist. Focus on strengths and practical adjustments.' },
  { title: 'Substance use & addiction', desc: 'Understand substance-related challenges and routes to support.', icon: HeartHandshake, overview: 'Substance use exists on a spectrum. It can become harmful when it affects health, relationships, safety, finances or responsibilities, or when a person finds it difficult to reduce or stop.', signs: 'Possible signs include cravings, using more than intended, unsuccessful attempts to cut down, neglecting responsibilities, continued use despite harm or withdrawal symptoms.', factors: 'Stress, trauma, social pressures, availability, mental health, physical health and biological vulnerability can all influence substance use.', support: 'Approach the person without shame. A health professional or specialised service can assess needs and discuss safe treatment. Withdrawal from some substances can be medically dangerous, so do not advise someone to stop suddenly without medical guidance.' },
  { title: 'Relationships, family & social wellbeing', desc: 'Explore communication, boundaries, conflict and healthy connection.', icon: UsersRound, overview: 'Relationships and social connection influence wellbeing. Healthy relationships allow respect, safety, communication and room for individual needs.', signs: 'Ongoing conflict, isolation, fear, controlling behaviour, difficulty expressing needs or feeling unsupported may signal that a relationship needs attention or outside help.', factors: 'Stress, communication patterns, family expectations, financial pressures, past experiences and unequal power can affect relationships.', support: 'Try calm communication and clear boundaries where it is safe. Seek support from a trusted person or qualified counsellor. If there is abuse, coercion or immediate danger, prioritise safety and seek appropriate help.' },
]

const links = [
  ['/knowledge', 'Knowledge centre'], ['/support', 'Support corner'], ['/directory', 'Professional support'],
  ['/ask', 'Ask a question'], ['/community', 'Community'], ['/faith', 'Faith & wellbeing'],
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navLinks = [['/knowledge', 'Knowledge'], ['/support', 'Support'], ['/directory', 'Find help'], ['/stories', 'Stories'], ['/community', 'Community'], ['/faith', 'Faith & wellbeing'], ['/about', 'About'], ['/contact', 'Contact']]
  return <header className="site-header subpage-header">
    <a className="brand" href="/" aria-label="Mind Your Mind home"><span className="brand-mark"><Leaf size={22} /></span><span className="brand-copy"><strong>mind your mind</strong><small>HEAL · GROW · THRIVE</small></span></a>
    <button className="mobile-menu subpage-mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
    <nav className={menuOpen ? 'main-nav subpage-nav open' : 'main-nav subpage-nav'} aria-label="Main navigation">{navLinks.map(([href, label]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
    <a className="header-cta" href="/support">Find support <ArrowUpRight size={16} /></a>
  </header>
}

function SiteFooter() {
  return <footer className="site-footer subpage-footer">
    <div className="footer-main section-wrap">
      <div className="footer-brand"><a className="brand brand-light" href="/"><span className="brand-mark"><Leaf size={22} /></span><span className="brand-copy"><strong>mind your mind</strong><small>HEAL · GROW · THRIVE</small></span></a><p>Creating safe spaces for healing, growth and restoration.</p></div>
      <div className="footer-links"><strong>Explore</strong>{links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}</div>
      <div className="footer-links"><strong>Our organisation</strong><a href="/about">About us</a><a href="/contact">Contact</a><a href="/resources">Resources</a><a href="/stories">Stories of Hope</a></div>
      <div className="footer-links"><strong>Trust & safety</strong><a href="/privacy">Privacy</a><a href="/safety">Safety guidelines</a><a href="/disclaimer">Disclaimer</a></div>
    </div>
    <div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} Mind Your Mind. All rights reserved.</span><span>Heal · Grow · Thrive</span></div>
    <p className="disclaimer">If you or someone else is in immediate danger, contact local emergency services or go to the nearest appropriate health facility.</p>
  </footer>
}

function InfoCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return <article className="public-info-card"><span className="public-card-icon"><Icon size={22} /></span><h3>{title}</h3><p>{children}</p></article>
}

function SupportCorner() {
  const [open, setOpen] = useState<number | null>(0)
  const items = [
    { icon: Heart, title: 'When emotions feel overwhelming', intro: 'Acknowledge what is happening without criticising yourself.', steps: ['Name the feeling as best you can: worried, sad, angry, numb or unsure.', 'Try slowing your breathing or grounding yourself in the room, if that feels comfortable.', 'Choose one manageable next step instead of solving everything at once.'] },
    { icon: Sprout, title: 'Everyday self-care', intro: 'Small routines can provide structure during difficult periods.', steps: ['Try to keep a gentle rhythm for sleep, meals and movement.', 'Make time for one activity that feels calming or meaningful.', 'Stay connected with someone you trust, even if you do not feel ready to explain everything.'] },
    { icon: MessageCircle, title: 'Talking to someone', intro: 'You can ask for support without having all the right words.', steps: ['Choose someone who is likely to listen respectfully.', 'Say what kind of support would help: listening, company or practical assistance.', 'If the first person cannot help, consider another trusted person or a qualified professional.'] },
    { icon: HandHeart, title: 'Supporting a loved one', intro: 'Being present and respectful can matter more than having perfect advice.', steps: ['Listen without judgement and avoid minimising what they share.', 'Ask what would feel helpful and respect their choices.', 'Encourage professional support when needed; do not diagnose or recommend medication.'] },
  ]
  return <><div className="public-section-heading"><span className="eyebrow">PRACTICAL GUIDANCE</span><h2>Find a starting point that feels right.</h2><p>Open a guide below for gentle, practical ideas. You can take what is useful and leave what is not.</p></div>
    <div className="support-guide-list">{items.map((item,i)=>{const Icon=item.icon;return <section className={open===i?'support-guide open':'support-guide'} key={item.title}><button type="button" className="support-guide-trigger" onClick={()=>setOpen(open===i?null:i)} aria-expanded={open===i}><span className="public-card-icon"><Icon size={22}/></span><span><strong>{item.title}</strong><small>{item.intro}</small></span><ChevronDownIcon open={open===i}/></button>{open===i&&<div className="support-guide-body"><ol>{item.steps.map(step=><li key={step}>{step}</li>)}</ol></div>}</section>})}</div>
    <div className="public-callout"><h3>When might professional support help?</h3><p>Consider speaking with a qualified professional if distress persists, becomes difficult to manage, affects daily life or you are worried about your safety or someone else's.</p><a className="text-link" href="/directory">Explore types of professional support <ArrowUpRight size={15}/></a></div>
    <div className="gentle-note"><ShieldCheck/><p><strong>Urgent safety:</strong> This website is not an emergency service. If someone is in immediate danger, seek urgent help from local emergency services or the nearest appropriate health facility.</p></div>
  </>
}

function ChevronDownIcon({open}:{open:boolean}) { return <span className={open?'guide-chevron rotated':'guide-chevron'}><ArrowRight size={17}/></span> }

function DirectoryPage() {
  const [selected,setSelected]=useState('all')
  const groups=[
    {id:'all',label:'All services'},
    {id:'counselling',label:'Counselling'},
    {id:'clinical',label:'Clinical care'},
    {id:'specialist',label:'Specialist services'},
  ]
  const services=[
    {id:'counselling',icon:MessageCircle,title:'Counsellors',desc:'Supportive conversations, coping skills, relationships, grief and life challenges.',ask:'Check training, supervision, professional affiliation and the issues they are qualified to support.'},
    {id:'clinical',icon:Brain,title:'Clinical & counselling psychologists',desc:'Psychological assessment and evidence-informed psychological therapies within their scope of practice.',ask:'Ask about qualifications, registration or professional affiliation, experience and fees.'},
    {id:'clinical',icon:Heart,title:'Psychiatrists & medical practitioners',desc:'Medical assessment and treatment for mental health concerns, including medication when clinically appropriate.',ask:'Confirm professional registration, appointment arrangements and follow-up care.'},
    {id:'specialist',icon:Sprout,title:'Child & adolescent services',desc:'Age-appropriate assessment and support for children, young people and caregivers.',ask:'Ask about child safeguarding, caregiver involvement and the provider’s experience with young people.'},
    {id:'specialist',icon:HeartHandshake,title:'Addiction & psychosocial services',desc:'Support for substance-related concerns, recovery and social or community wellbeing.',ask:'Ask what services are offered, whether medical support is available and how referrals work.'},
    {id:'specialist',icon:UsersRound,title:'Psychiatric nursing & community teams',desc:'Ongoing support, care coordination, education and links to wider health services.',ask:'Confirm the team’s role, location, referral process and available hours.'},
  ]
  const visible=selected==='all'?services:services.filter(s=>s.id===selected)
  return <><div className="directory-intro"><div><span className="eyebrow">UNDERSTANDING YOUR OPTIONS</span><h2>Different needs call for different kinds of support.</h2><p>Use these categories to understand what type of professional or service may be relevant. This is not yet a list of verified providers.</p></div><div className="directory-count"><strong>01</strong><span>Choose a service<br/>category to explore</span></div></div>
    <div className="directory-filters" aria-label="Filter service categories">{groups.map(g=><button key={g.id} type="button" className={selected===g.id?'selected':''} onClick={()=>setSelected(g.id)}>{g.label}</button>)}</div>
    <div className="directory-service-grid">{visible.map(s=>{const Icon=s.icon;return <article className="directory-service-card" key={s.title}><span className="public-card-icon"><Icon size={22}/></span><h3>{s.title}</h3><p>{s.desc}</p><div className="directory-question"><strong>What to check</strong><span>{s.ask}</span></div></article>})}</div>
    <div className="directory-verification"><ShieldCheck size={22}/><div><strong>We verify before we list.</strong><p>Provider names, phone numbers, email addresses, locations, fees and qualifications will appear only after verification. Those details will be maintained through the organisation's admin panel, not embedded in the website code.</p></div></div>
    <div className="public-callout"><h3>Know a service we should review?</h3><p>When the directory submission process is ready, you will be able to suggest a provider for verification. We will not publish unverified contacts.</p><a className="text-link" href="/contact">Visit contact information <ArrowUpRight size={15}/></a></div>
  </>
}

function AskPage() {
  return <><div className="ask-layout"><div className="ask-process"><span className="eyebrow">HOW IT WILL WORK</span><h2>Your question deserves a thoughtful response.</h2><p>When this service opens, questions will go through a careful review before an educational answer is shared.</p><ol><li><span>01</span><div><strong>Send a question</strong><small>You will be able to choose whether your name is included.</small></div></li><li><span>02</span><div><strong>Safety and privacy review</strong><small>Moderators will remove identifying details and check whether the question is suitable to answer publicly.</small></div></li><li><span>03</span><div><strong>Educational response</strong><small>Approved questions may receive general guidance. This will not be diagnosis or personal treatment.</small></div></li></ol></div><aside className="ask-side-note"><LockKeyhole size={25}/><h3>Your privacy matters.</h3><p>We will explain what information is collected, who can review it and how it may be used before accepting submissions.</p><span className="coming-soon-label">QUESTION SUBMISSIONS NOT OPEN YET</span></aside></div>
    <div className="gentle-note"><ShieldCheck/><p><strong>Please do not send urgent or identifying information.</strong> This service will not be monitored for emergencies. If someone is in immediate danger, seek urgent local help or go to an appropriate health facility.</p></div>
  </>
}


function WellbeingCheckIn() {
  const [feeling, setFeeling] = useState('')
  const [pressure, setPressure] = useState('')
  const [need, setNeed] = useState('')
  const [showReflection, setShowReflection] = useState(false)
  const complete = Boolean(feeling && pressure && need)
  const feelingText: Record<string, string> = {
    steady: 'You are feeling fairly steady right now. It is okay to appreciate that, while still making room for rest and support.',
    mixed: 'You are carrying a mix of feelings. You do not have to sort them all out at once; noticing them is already a useful first step.',
    low: 'Things may feel heavy at the moment. Try to be gentle with yourself and consider reaching out to someone you trust.',
    unsure: 'It can be difficult to name what is happening inside. You do not need to force an answer; give yourself time and space.'
  }
  const needText: Record<string, string> = {
    rest: 'A little rest or a quieter moment may help. Choose something manageable and give yourself permission to pause.',
    listen: 'A supportive conversation may help. You could ask someone you trust to listen without trying to fix everything.',
    practical: 'One practical next step may feel more manageable than the whole problem. Pick something small you can do today.',
    professional: 'You may want to speak with a qualified health or mental-health professional, especially if this has been persistent or is affecting daily life.'
  }
  return <section className="wellbeing-checkin">
    <div className="checkin-intro"><span className="eyebrow">A PRIVATE, GENTLE REFLECTION</span><h2>How are things for you today?</h2><p>Take a breath and choose what feels closest. You can skip this at any time. Nothing is stored or sent.</p></div>
    <div className="checkin-question"><span className="checkin-step">01</span><div><h3>How would you describe how you feel right now?</h3><p>There is no right answer. Choose the closest fit.</p></div></div>
    <div className="checkin-options">
      {[[ 'steady','Mostly steady' ],[ 'mixed','A mix of feelings' ],[ 'low','Low or overwhelmed' ],[ 'unsure','Not sure yet' ]].map(([value,label])=><button type="button" key={value} className={feeling===value?'selected':''} onClick={()=>{setFeeling(value);setShowReflection(false)}} aria-pressed={feeling===value}>{label}</button>)}
    </div>
    <div className="checkin-question"><span className="checkin-step">02</span><div><h3>How much is weighing on you?</h3><p>Think about what feels manageable today.</p></div></div>
    <div className="checkin-options">
      {[[ 'light','A little' ],[ 'some','Some things' ],[ 'a-lot','Quite a lot' ],[ 'unsure','Hard to tell' ]].map(([value,label])=><button type="button" key={value} className={pressure===value?'selected':''} onClick={()=>{setPressure(value);setShowReflection(false)}} aria-pressed={pressure===value}>{label}</button>)}
    </div>
    <div className="checkin-question"><span className="checkin-step">03</span><div><h3>What might help most right now?</h3><p>Choose what you feel you need — not what you think you should need.</p></div></div>
    <div className="checkin-options">
      {[[ 'rest','Rest or quiet time' ],[ 'listen','Someone to listen' ],[ 'practical','Practical help with something' ],[ 'professional','Professional support' ]].map(([value,label])=><button type="button" key={value} className={need===value?'selected':''} onClick={()=>{setNeed(value);setShowReflection(false)}} aria-pressed={need===value}>{label}</button>)}
    </div>
    <div className="checkin-actions"><button type="button" className="button button-primary" disabled={!complete} onClick={()=>setShowReflection(true)}>See my reflection <ArrowRight size={16}/></button><button type="button" className="checkin-reset" onClick={()=>{setFeeling('');setPressure('');setNeed('');setShowReflection(false)}}>Start again</button></div>
    {showReflection && <div className="checkin-reflection" aria-live="polite"><span className="eyebrow">A GENTLE NEXT STEP</span><h3>Thank you for taking this moment.</h3><p>{feelingText[feeling]}</p><p>{needText[need]}</p><p className="checkin-pressure-note">{pressure==='a-lot'?'Because a lot feels heavy right now, consider making your next step small and asking someone supportive to stay connected.':pressure==='some'?'You may find it helpful to choose one thing to focus on, rather than carrying everything at once.':'There is no need to solve everything today. Notice what helps you feel supported.'}</p><a className="text-link" href={need==='professional'?'/directory':'/support'}>{need==='professional'?'Explore professional support':'Explore practical support'} <ArrowUpRight size={15}/></a></div>}
    <div className="gentle-note"><ShieldCheck/><p><strong>Important:</strong> This reflection is not a mental-health test and cannot identify or rule out a condition. If distress persists, affects daily life or worries you, consider speaking with a qualified professional. If you or someone else is in immediate danger, seek urgent help from a nearby health facility or appropriate local emergency service.</p></div>
  </section>
}

function KnowledgeCentre() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All topics')
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null)
  const categories = ['All topics', 'Everyday wellbeing', 'Mental health', 'Family & development', 'Relationships', 'Recovery & support']
  const topicCategories = [
    'Everyday wellbeing', 'Mental health', 'Mental health',
    'Family & development', 'Recovery & support', 'Relationships',
  ]
  const filtered = topics.map((topic, index) => ({ ...topic, category: topicCategories[index] }))
    .filter(topic => {
      const matchesCategory = category === 'All topics' || topic.category === category
      const term = search.trim().toLowerCase()
      const matchesSearch = !term || [topic.title, topic.desc, topic.overview, topic.signs, topic.factors, topic.support].join(' ').toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  const active = topics.find(topic => topic.title === selectedTitle) ?? null

  return <>
    <div className="knowledge-welcome">
      <div className="knowledge-welcome-copy">
        <span className="eyebrow">LEARN AT YOUR OWN PACE</span>
        <h2>Knowledge can make the next step feel clearer.</h2>
        <p>Explore practical, compassionate guides to mental health and everyday wellbeing. Search for a subject or browse by topic — there is no test and no pressure to know where to begin.</p>
      </div>
      <div className="knowledge-reading-note"><BookOpen size={23}/><strong>Start with what matters to you.</strong><span>Each guide is written in clear language and can be explored at your own pace.</span></div>
    </div>
    <div className="knowledge-library-tools">
      <label className="knowledge-search"><span className="sr-only">Search knowledge guides</span><input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search topics, experiences or support..." /><span aria-hidden="true">⌕</span></label>
      <div className="knowledge-category-filters" aria-label="Filter knowledge topics">
        {categories.map(item => <button type="button" key={item} className={category === item ? 'selected' : ''} onClick={() => { setCategory(item); setSelectedTitle(null) }}>{item}</button>)}
      </div>
      <div className="knowledge-results-line"><span>{filtered.length} {filtered.length === 1 ? 'guide' : 'guides'} to explore</span>{(search || category !== 'All topics') && <button type="button" onClick={() => { setSearch(''); setCategory('All topics'); setSelectedTitle(null) }}>Clear filters</button>}</div>
    </div>
    {filtered.length > 0 ? <div className="knowledge-topic-grid">
      {filtered.map(topic => { const Icon = topic.icon; const isSelected = selectedTitle === topic.title; return <button type="button" className={isSelected ? 'knowledge-topic-card active' : 'knowledge-topic-card'} key={topic.title} onClick={() => setSelectedTitle(isSelected ? null : topic.title)} aria-expanded={isSelected}>
        <span className="knowledge-card-topline"><span className="public-card-icon"><Icon size={22} /></span><small>{topic.category}</small></span>
        <strong>{topic.title}</strong><small className="knowledge-card-description">{topic.desc}</small>
        <span className="knowledge-topic-link">{isSelected ? 'Close guide' : 'Read this guide'} <ArrowRight size={14} /></span>
      </button> })}
    </div> : <div className="knowledge-empty"><BookOpen size={25}/><strong>No guides match that search.</strong><p>Try a different word or clear the filters to browse all topics.</p><button type="button" onClick={() => { setSearch(''); setCategory('All topics') }}>Show all guides</button></div>}
    {active && <section className="knowledge-detail knowledge-reading-view" aria-live="polite">
      <div className="knowledge-reading-toolbar"><span className="eyebrow">KNOWLEDGE GUIDE · READ AT YOUR OWN PACE</span><button type="button" onClick={() => setSelectedTitle(null)}>Close guide <span aria-hidden="true">×</span></button></div>
      <div className="knowledge-detail-heading"><h2>{active.title}</h2><p>{active.overview}</p></div>
      <div className="knowledge-detail-grid">
        <article><span>01 · UNDERSTANDING</span><h3>What someone might experience</h3><p>{active.signs}</p></article>
        <article><span>02 · CONTEXT</span><h3>What can contribute?</h3><p>{active.factors}</p></article>
        <article><span>03 · NEXT STEPS</span><h3>Finding support</h3><p>{active.support}</p></article>
      </div>
      <div className="knowledge-detail-actions"><a className="button button-primary" href="/support">Explore practical support <ArrowRight size={15} /></a><a className="text-link" href="/directory">Understand professional support options <ArrowUpRight size={15} /></a></div>
    </section>}
    <div className="gentle-note"><ShieldCheck /><p><strong>A note about diagnosis:</strong> Reading about a topic cannot tell you whether you or another person has a condition. A qualified health professional can discuss concerns, assessment and appropriate care. If someone may be in immediate danger, seek urgent local help.</p></div>
  </>
}

export default function PublicPage({ page }: { page: PageKey }) {
  const data = pageContent[page]
  return <div className="site-shell public-page"><SiteHeader />
    <main>
      <section className="public-hero"><div className="public-hero-copy"><a className="back-home" href="/"><ArrowLeft size={15} /> Back to home</a><span className="eyebrow">{data.eyebrow}</span><h1>{data.title}</h1><p>{data.intro}</p><div className="public-hero-actions"><a className="button button-primary" href="/support">Explore support <ArrowRight size={16} /></a><a className="button button-secondary" href="/knowledge">Learn more</a></div></div><div className="public-hero-image"><SitePhoto slot={`${page}.hero`} alt={`${data.eyebrow.toLowerCase()} supporting photograph`} fallbackUrl="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1000&q=85" /></div></section>
      <div className="public-content section-wrap">
        {page === 'check-in' && <WellbeingCheckIn />}
        {page === 'knowledge' && <KnowledgeCentre />}

        {page === 'support' && <SupportCorner />}
        {page === 'community' && <>
          <div className="public-section-heading"><span className="eyebrow">CONNECTION WITH CARE</span><h2>Supportive spaces should feel welcoming and well guided.</h2><p>We intend to start small, with topic-focused WhatsApp circles before considering a website forum. Participation will always be voluntary.</p></div>
          <div className="public-card-grid"><InfoCard icon={UsersRound} title="Small, topic-focused circles">Future groups may focus on areas such as young adult wellbeing, family support, coping with stress and caregiver encouragement. Separate spaces will be considered where age or safeguarding needs differ.</InfoCard><InfoCard icon={ShieldCheck} title="Clear community boundaries">No peer diagnosis, medication instructions, harassment, hate, harmful content, unsolicited promotion or pressure to disclose personal experiences.</InfoCard><InfoCard icon={HeartHandshake} title="Trained moderation">Moderators will explain group expectations, respond to concerns within their role and signpost people to qualified or urgent support when needed.</InfoCard><InfoCard icon={LockKeyhole} title="Honest privacy expectations">WhatsApp groups reveal some account information to other members. Participants will be told what is visible and why group confidentiality cannot be guaranteed.</InfoCard><InfoCard icon={MessageCircle} title="Listen without trying to fix">Members will be encouraged to listen respectfully, avoid judgement and share only what they are comfortable sharing.</InfoCard><InfoCard icon={Sprout} title="A careful next step">A website forum may be considered later, only after moderation capacity, reporting tools, privacy arrangements and safeguarding procedures are ready.</InfoCard></div>
          <div className="public-callout"><h3>Community joining is not open yet.</h3><p>We are not publishing WhatsApp invite links until the group rules, moderators and safety processes are ready. Please do not send personal or crisis information through social media while waiting.</p><a className="text-link" href="/safety">Read our community safety principles <ArrowUpRight size={15} /></a></div>
          <div className="gentle-note"><ShieldCheck/><p><strong>Need help now?</strong> Community spaces are not emergency or clinical services. If someone may be in immediate danger, seek urgent help from a nearby health facility or appropriate local emergency service.</p></div>
        </>}
        {page === 'faith' && <>
          <div className="faith-feature"><div className="faith-feature-mark"><Sparkles size={36} /><span>Hope is welcome here.</span></div><div><h2>Faith can support the journey — and professional care can too.</h2><p>For many people, prayer, spiritual community, reflection and faith traditions provide strength. Mental health challenges are not proof of weak faith, and seeking professional help is not a failure.</p></div></div>
          <div className="public-section-heading"><span className="eyebrow">A COMPASSIONATE APPROACH</span><h2>Support the whole person, without judgement.</h2><p>People relate to faith in different ways. These ideas are invitations, not expectations; no one should be pressured to follow a spiritual practice or disclose their beliefs.</p></div>
          <div className="public-card-grid"><InfoCard icon={Heart} title="Make room for compassion">Respond to yourself and others with patience. Avoid shame, blame or treating distress as a personal or spiritual failure.</InfoCard><InfoCard icon={Sprout} title="Keep helpful supports connected">Trusted faith leaders and supportive communities may walk alongside a person, with their consent, while qualified professionals provide clinical care.</InfoCard><InfoCard icon={MessageCircle} title="Offer presence, not pressure">Ask what kind of support someone wants. Listening, practical help and companionship may be more useful than giving explanations or unsolicited advice.</InfoCard><InfoCard icon={BookOpen} title="Gentle personal reflection">If it is meaningful to you, prayer, journaling, meditation, music or time in nature may offer comfort. Stop any practice that increases distress.</InfoCard><InfoCard icon={UsersRound} title="Build supportive communities">Faith communities can encourage belonging, kindness and practical support while respecting privacy, personal choice and professional boundaries.</InfoCard><InfoCard icon={ShieldCheck} title="Do not delay urgent care">Spiritual practices should never be used to prevent someone from accessing medical or mental health assessment and treatment.</InfoCard></div>
          <div className="public-callout"><h3>Faith and professional support can work alongside each other.</h3><p>A trusted spiritual leader may offer personal encouragement, while qualified health professionals assess mental health concerns and discuss appropriate care. Neither role should be misrepresented as the other.</p><a className="text-link" href="/directory">Explore types of professional support <ArrowUpRight size={15}/></a></div>
        </>}
        {page === 'about' && <>
          <div className="about-statement"><h2>Heal. Grow. Thrive.</h2><p>We want mental-health conversations to feel more approachable, informed and connected to the realities of people and families in Uganda and across Africa.</p></div>
          <div className="public-card-grid"><InfoCard icon={BookOpen} title="Education without stigma">Share accessible information that encourages understanding rather than fear or judgement.</InfoCard><InfoCard icon={HandHeart} title="Support with dignity">Help people discover practical support options and pathways to qualified care.</InfoCard><InfoCard icon={UsersRound} title="Connection with care">Encourage supportive relationships and communities with safety, privacy and clear boundaries.</InfoCard></div>
        </>}
        {page === 'directory' && <DirectoryPage />}
        {page === 'ask' && <AskPage />}
        {page === 'resources' && <>
          <div className="public-section-heading"><span className="eyebrow">A TOOLKIT FOR EVERYDAY WELLBEING</span><h2>Small steps, chosen with care.</h2><p>These short exercises are optional. Adapt them to your circumstances, skip anything that does not feel comfortable and seek individual guidance when you need it.</p></div>
          <div className="public-card-grid"><InfoCard icon={BookOpen} title="A feelings check-in">Pause and ask: What am I feeling? Where do I notice it? What might I need right now? Is there one safe person I could speak to? You do not need to find perfect answers.</InfoCard><InfoCard icon={Sprout} title="A grounding pause">If it feels comfortable, notice your feet on the floor. Look around and name a few things you can see, hear or physically feel. You can stop at any time.</InfoCard><InfoCard icon={MessageCircle} title="Starting a conversation">You might say: “I have had a lot on my mind lately. Could you listen for a few minutes? I do not need you to solve it.” Choose someone you feel safe speaking with.</InfoCard><InfoCard icon={Heart} title="A gentle routine">Choose one manageable action for today, such as drinking water, eating something nourishing, stepping outside or taking a short rest. Small actions count.</InfoCard><InfoCard icon={UsersRound} title="A support map">Think of one person for emotional support, one person for practical help and one professional or service you could approach if things become difficult.</InfoCard><InfoCard icon={ShieldCheck} title="A digital wellbeing pause">Consider taking a short break from distressing content, muting accounts that increase stress or choosing a time to put your phone aside. Keep access to important support contacts.</InfoCard></div>
          <div className="public-callout"><h3>Looking for more detailed guidance?</h3><p>Visit the Support Corner for step-by-step ideas, or the Knowledge Centre for educational guides about mental health and wellbeing.</p><a className="text-link" href="/support">Visit the Support Corner <ArrowUpRight size={15}/></a></div>
          <p className="resource-caution">These are general wellbeing ideas, not treatment or a substitute for professional care. Some exercises may not suit every person or situation. If an activity makes you feel worse, stop and consider speaking with someone you trust or a qualified professional.</p>
        </>}
        {page === 'contact' && <>
          <div className="public-section-heading"><span className="eyebrow">HOW TO REACH THE TEAM</span><h2>We welcome thoughtful enquiries.</h2><p>Use the official contact channels published here once they have been confirmed by the organisation. We will not guess or display unverified phone numbers, email addresses or social accounts.</p></div>
          <div className="public-card-grid"><InfoCard icon={Mail} title="General enquiries">For website feedback, general questions and partnership enquiries, please use the organisation's verified email or telephone contact once published.</InfoCard><InfoCard icon={HeartHandshake} title="Support requests">Mind Your Mind is an education and support-pathway initiative, not a crisis line or clinical service. For urgent help, contact an appropriate local emergency service or visit a nearby health facility.</InfoCard><InfoCard icon={ShieldCheck} title="Share safely">Do not send detailed medical histories, passwords, identity documents or highly sensitive personal information through general contact channels.</InfoCard></div>
          <div className="public-callout"><h3>Official contact details are being prepared.</h3><p>The organisation's email, phone, WhatsApp, address, opening hours and social links will be published here after verification and connected to the central website settings, so authorised staff can update them without changing website code.</p></div>
          <div className="gentle-note"><LockKeyhole/><p><strong>Questions about mental health?</strong> Visit the <a className="text-link" href="/knowledge">Knowledge Centre</a> for educational information or the <a className="text-link" href="/support">Support Corner</a> for practical guidance. Please do not use general contact channels for emergencies.</p></div>
        </>}
        {page === 'privacy' && <>
          <div className="policy-copy"><h2>Our privacy commitments</h2><ul><li>We aim to collect only the information necessary for a clearly explained purpose.</li><li>We will explain whether information is public, private or shared with a service provider before asking you to submit it.</li><li>We will not promise absolute confidentiality in community spaces or where a safeguarding or legal duty may apply.</li><li>We will take reasonable steps to protect information and limit access to authorised people.</li><li>You should avoid sharing identifying or highly sensitive personal details in public comments or general enquiries.</li></ul><p>This page describes our intended approach. A complete, legally reviewed privacy notice will be published before personal-data collection features are activated.</p></div>
        </>}
        {page === 'safety' && <>
          <div className="public-card-grid"><InfoCard icon={Heart} title="Respect every person">No harassment, discrimination, bullying, shaming or pressure to share personal experiences.</InfoCard><InfoCard icon={ShieldCheck} title="Protect boundaries">No peer diagnosis, medication directions, unverified treatment claims or instructions that could cause harm.</InfoCard><InfoCard icon={LockKeyhole} title="Respect privacy">Do not screenshot, forward or identify other members without their informed permission. Group spaces cannot guarantee that every participant will keep information private.</InfoCard><InfoCard icon={UsersRound} title="Safeguard children">Children and adults require age-appropriate, separate spaces and appropriate safeguarding procedures. We will not open child-facing community spaces until these are in place.</InfoCard></div>
          <div className="public-callout"><h3>When someone may be at risk</h3><p>Moderators are not emergency responders. If there is immediate danger, contact local emergency services or an appropriate health facility. Do not rely on a website message or community group for urgent intervention.</p></div>
        </>}
        {page === 'disclaimer' && <>
          <div className="policy-copy"><h2>Educational information only</h2><p>Content on Mind Your Mind is for general education and awareness. It is not a diagnosis, medical advice, psychotherapy, emergency response or a substitute for assessment and treatment from a qualified professional.</p><h2>Seek individual guidance</h2><p>People experience mental health concerns differently. A qualified professional can consider your circumstances, explain options and help you make informed decisions.</p><h2>External services</h2><p>Any future directory or external link will need to be checked. Inclusion does not automatically mean Mind Your Mind guarantees a provider's services, availability, fees or outcomes.</p></div>
        </>}
      </div>
      <section className="public-next-step"><div><span className="eyebrow">ONE STEP AT A TIME</span><h2>You deserve understanding and support.</h2><p>Explore information, find a next step or return whenever you are ready.</p></div><a className="button button-light" href="/">Return to homepage <ArrowRight size={16} /></a></section>
    </main>
    <SiteFooter />
  </div>
}
