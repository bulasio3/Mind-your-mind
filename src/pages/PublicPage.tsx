import { useState } from 'react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Brain, HeartHandshake,
  ShieldCheck, UsersRound, Sprout, MessageCircle, HandHeart, Mail, MapPin,
  Phone, LockKeyhole, Leaf, ChevronRight, CircleHelp, Heart, Sparkles
} from 'lucide-react'

type PageKey = 'knowledge' | 'support' | 'community' | 'faith' | 'about' | 'contact' | 'ask' | 'directory' | 'resources' | 'privacy' | 'safety' | 'disclaimer'

const pageContent: Record<PageKey, { eyebrow: string; title: string; intro: string }> = {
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
  ['Emotions & everyday wellbeing', 'Understanding feelings, stress, grief, self-esteem and emotional changes.'],
  ['Anxiety & mood', 'Learn about anxiety, depression, mood changes and when to seek an assessment.'],
  ['Psychosis & related experiences', 'Understand changes in perception, thinking and behaviour with compassion.'],
  ['Neurodevelopment & childhood', 'Explore development, learning, attention, behaviour and support for children and caregivers.'],
  ['Substance use & addiction', 'Understand substance-related challenges and pathways to non-judgemental support.'],
  ['Relationships, family & social wellbeing', 'Explore communication, boundaries, conflict, caregiving and healthy connection.'],
]

const links = [
  ['/knowledge', 'Knowledge centre'], ['/support', 'Support corner'], ['/directory', 'Professional support'],
  ['/ask', 'Ask a question'], ['/community', 'Community'], ['/faith', 'Faith & wellbeing'],
]

function SiteHeader() {
  return <header className="site-header subpage-header">
    <a className="brand" href="/" aria-label="Mind Your Mind home"><span className="brand-mark"><Leaf size={22} /></span><span className="brand-copy"><strong>mind your mind</strong><small>HEAL · GROW · THRIVE</small></span></a>
    <nav className="main-nav subpage-nav">{links.slice(0, 5).map(([href, label]) => <a href={href} key={href}>{label}</a>)}</nav>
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

function InfoCard({ icon: Icon, title, children }: { icon: typeof Heart; title: string; children: React.ReactNode }) {
  return <article className="public-info-card"><span className="public-card-icon"><Icon size={22} /></span><h3>{title}</h3><p>{children}</p></article>
}

export default function PublicPage({ page }: { page: PageKey }) {
  const [expanded, setExpanded] = useState<number | null>(0)
  const data = pageContent[page]
  return <div className="site-shell public-page"><SiteHeader />
    <main>
      <section className="public-hero"><a className="back-home" href="/"><ArrowLeft size={15} /> Back to home</a><span className="eyebrow">{data.eyebrow}</span><h1>{data.title}</h1><p>{data.intro}</p><div className="public-hero-actions"><a className="button button-primary" href="/support">Explore support <ArrowRight size={16} /></a><a className="button button-secondary" href="/knowledge">Learn more</a></div></section>
      <div className="public-content section-wrap">
        {page === 'knowledge' && <>
          <div className="public-section-heading"><span className="eyebrow">LEARN AT YOUR OWN PACE</span><h2>Explore the topics that matter.</h2><p>Mental health exists on a spectrum and is influenced by many parts of life. These introductions are educational, not diagnostic.</p></div>
          <div className="public-card-grid">{topics.map(([title, desc], i) => <InfoCard key={title} icon={[Brain, Heart, Sprout, UsersRound, HeartHandshake, MessageCircle][i]} title={title}>{desc}</InfoCard>)}</div>
          <div className="gentle-note"><ShieldCheck /><p><strong>A note about diagnosis:</strong> Reading about a condition cannot tell you whether you or another person has it. A qualified health professional can discuss concerns, assessment and appropriate care.</p></div>
        </>}
        {page === 'support' && <>
          <div className="public-section-heading"><span className="eyebrow">START WITH WHAT FEELS POSSIBLE</span><h2>Support can begin with one small step.</h2></div>
          <div className="public-card-grid"><InfoCard icon={Heart} title="Pause and notice">Give yourself a moment. Notice what you are feeling without judging yourself for it.</InfoCard><InfoCard icon={Sprout} title="Care for your basics">Where possible, make room for rest, regular meals, movement and time with someone safe.</InfoCard><InfoCard icon={MessageCircle} title="Talk to someone you trust">You do not need perfect words. You can simply say that things have been difficult and you would appreciate being heard.</InfoCard><InfoCard icon={HeartHandshake} title="Consider professional support">A counsellor, psychologist, doctor or other qualified provider can help you explore what is happening and what support may help.</InfoCard></div>
          <div className="public-callout"><h3>Supporting someone else?</h3><p>Listen without rushing to fix things. Ask what would feel helpful, respect their choices and encourage professional care when needed. Avoid judgement, threats or promises you cannot keep.</p><a className="text-link" href="/directory">Explore professional support <ArrowUpRight size={15} /></a></div>
        </>}
        {page === 'community' && <>
          <div className="public-card-grid"><InfoCard icon={UsersRound} title="Topic-focused circles">We plan to begin with carefully guided WhatsApp spaces organised around shared topics, rather than one large unstructured group.</InfoCard><InfoCard icon={ShieldCheck} title="Clear community boundaries">No diagnosis of others, medication instructions, harassment, harmful content or pressure to disclose personal experiences.</InfoCard><InfoCard icon={HeartHandshake} title="Moderation matters">Community spaces will open when appropriate moderation, safeguarding and response processes are ready.</InfoCard></div>
          <div className="public-callout"><h3>Not open for public joining yet</h3><p>We are preparing the guidelines and moderation approach first. This helps us build a space that is safer and more supportive. Please check back for updates.</p><a className="text-link" href="/safety">Read our safety principles <ArrowUpRight size={15} /></a></div>
        </>}
        {page === 'faith' && <>
          <div className="faith-feature"><div className="faith-feature-mark"><Sparkles size={36} /><span>Hope is welcome here.</span></div><div><h2>Faith can support the journey — and professional care can too.</h2><p>For many people, prayer, spiritual community, reflection and faith traditions provide strength. Mental health challenges are not proof of weak faith, and seeking professional help is not a failure.</p></div></div>
          <div className="public-card-grid"><InfoCard icon={Heart} title="Make room for compassion">Respond to yourself and others with patience. Avoid shame, blame or treating distress as a personal or spiritual failure.</InfoCard><InfoCard icon={Sprout} title="Keep helpful supports connected">Trusted faith leaders and supportive communities may walk alongside a person, with their consent, while qualified professionals provide clinical care.</InfoCard><InfoCard icon={ShieldCheck} title="Do not delay urgent care">Spiritual practices should never be used to prevent someone from accessing medical or mental health assessment and treatment.</InfoCard></div>
        </>}
        {page === 'about' && <>
          <div className="about-statement"><h2>Heal. Grow. Thrive.</h2><p>We want mental-health conversations to feel more approachable, informed and connected to the realities of people and families in Uganda and across Africa.</p></div>
          <div className="public-card-grid"><InfoCard icon={BookOpen} title="Education without stigma">Share accessible information that encourages understanding rather than fear or judgement.</InfoCard><InfoCard icon={HandHeart} title="Support with dignity">Help people discover practical support options and pathways to qualified care.</InfoCard><InfoCard icon={UsersRound} title="Connection with care">Encourage supportive relationships and communities with safety, privacy and clear boundaries.</InfoCard></div>
        </>}
        {page === 'directory' && <>
          <div className="public-section-heading"><h2>Types of support to look for</h2><p>Depending on your needs, you may consider speaking with a:</p></div>
          <div className="public-card-grid"><InfoCard icon={HeartHandshake} title="Counsellor">For supportive conversations, coping strategies and life challenges. Check training, professional affiliation and scope of practice.</InfoCard><InfoCard icon={Brain} title="Clinical or counselling psychologist">For psychological assessment and evidence-informed therapy within their qualifications.</InfoCard><InfoCard icon={Heart} title="Psychiatrist or medical doctor">For medical assessment, diagnosis and treatment of mental health conditions.</InfoCard><InfoCard icon={UsersRound} title="Specialist or community service">For child and adolescent needs, substance-use support, psychiatric nursing or psychosocial services.</InfoCard></div>
          <div className="public-callout"><h3>Our Uganda-focused directory is being prepared.</h3><p>We will publish provider details only after checking available information such as location, services, contact details and qualifications or registration where applicable. We do not want to list unverified contacts or imply endorsement.</p><a className="text-link" href="/contact">Suggest a service or ask about the directory <ArrowUpRight size={15} /></a></div>
        </>}
        {page === 'ask' && <>
          <div className="public-callout ask-callout"><CircleHelp size={30} /><h3>Questions will be reviewed before answers are published.</h3><p>The Ask Mind Your Mind service is being prepared. It will provide general educational guidance, not diagnosis, prescriptions or individual treatment plans. We will explain privacy and consent before accepting submissions.</p></div>
          <div className="public-card-grid"><InfoCard icon={LockKeyhole} title="Privacy first">We intend to offer an anonymous option and collect only the information needed to review a question safely.</InfoCard><InfoCard icon={ShieldCheck} title="Careful moderation">Questions may be edited to remove identifying details and will not be published if they could put someone at risk.</InfoCard><InfoCard icon={HeartHandshake} title="Not an emergency service">If you may be in immediate danger or need urgent care, contact local emergency services or visit an appropriate health facility.</InfoCard></div>
        </>}
        {page === 'resources' && <>
          <div className="public-card-grid"><InfoCard icon={BookOpen} title="A feelings check-in">Ask yourself: What am I feeling? What might I need right now? Is there one safe person I could speak to?</InfoCard><InfoCard icon={Sprout} title="A grounding pause">Notice your feet on the floor. Slowly name a few things you can see, hear and feel around you. Stop if it makes you uncomfortable.</InfoCard><InfoCard icon={MessageCircle} title="Starting a conversation">Try: “I have had a lot on my mind lately. Could you listen for a few minutes? I do not need you to solve it.”</InfoCard><InfoCard icon={Heart} title="A gentle routine">Choose one manageable action for today, such as drinking water, stepping outside or taking a short rest.</InfoCard></div>
          <p className="resource-caution">These ideas are general wellbeing practices, not treatment. They may not suit every person or situation.</p>
        </>}
        {page === 'contact' && <>
          <div className="public-card-grid"><InfoCard icon={Mail} title="General enquiries">For general questions, feedback and partnership enquiries, use the contact channel provided by the Mind Your Mind team.</InfoCard><InfoCard icon={HeartHandshake} title="Support requests">This website is not monitored as a crisis service. Please seek help from local emergency services, a health facility or a qualified professional if support is urgent.</InfoCard><InfoCard icon={ShieldCheck} title="Share safely">Please do not send detailed medical histories, passwords, identity documents or sensitive information through general contact channels.</InfoCard></div>
          <div className="public-callout"><h3>Contact details will be added after verification.</h3><p>We are leaving this space ready for the organisation's official email, telephone number and social channels rather than displaying unverified contact information.</p></div>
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
