export type Placement = { key: string; label: string; placement: string; alt: string }
export const placements: Placement[] = [
  { key:'home.hero', label:'Homepage hero photograph', placement:'hero', alt:'People sharing a moment of connection' },
  { key:'home.community.primary', label:'Homepage community — main photo', placement:'section', alt:'Friends spending time together outdoors' },
  { key:'home.community.secondary', label:'Homepage community — second photo', placement:'section', alt:'A small group having a supportive conversation' },
  { key:'home.stories.featured', label:'Homepage Stories of Hope photo', placement:'section', alt:'People sharing experiences' },
  { key:'home.counsellor', label:'Homepage counsellor photo', placement:'section', alt:'Our counsellor' },
  { key:'answers.hero', label:'Answers page hero', placement:'hero', alt:'A supportive conversation in a calm setting' },
  { key:'knowledge.hero', label:'Knowledge Centre hero', placement:'hero', alt:'A welcoming mental health learning space' },
  { key:'support.hero', label:'Support Corner hero', placement:'hero', alt:'A supportive conversation' },
  { key:'community.hero', label:'Community page hero', placement:'hero', alt:'People connecting in a supportive community' },
  { key:'faith.hero', label:'Faith & Wellbeing hero', placement:'hero', alt:'A peaceful moment of reflection' },
  { key:'about.hero', label:'About page hero', placement:'hero', alt:'People coming together' },
  { key:'contact.hero', label:'Contact page hero', placement:'hero', alt:'A welcoming space' },
  { key:'directory.hero', label:'Professional Support Directory hero', placement:'hero', alt:'A caring professional conversation' },
]
export const guides: Record<string, string> = {
  'home.hero': 'Top of the homepage. Best: one warm, real photo of people in Uganda in an ordinary calm moment. About 1600 px on the long side. Do not use photos of identifiable children. Leave empty to keep a clean text-only top.',
  'home.community.primary': 'Homepage community block. Best: a circle of chairs, hands together or a shared meal. Faces are not needed. Landscape, about 1400 x 1050 px.',
  'home.stories.featured': 'Homepage stories block. Best: a calm scene with no identifiable person. Landscape, about 1400 x 1050 px.',
  'home.counsellor': 'Homepage counsellor note. A friendly head-and-shoulders photo, used only with her permission. Square or portrait, about 800 x 800 px.'
}
export const defaultGuide = 'Wide landscape photo, about 1600 x 900 px. Choose a calm, respectful image. Do not use photos of identifiable children, and only use photos you have permission to publish.'
