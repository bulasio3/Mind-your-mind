export const ABOUT_KEY = 'about.page'
export type AboutContent = { heading: string; statement: string; cards: string; partnerTitle: string; partnerText: string }

/** Shown until an administrator saves their own wording. Cards: one per line as "Title | Description". */
export const aboutDefaults: AboutContent = {
  heading: 'Heal. Grow. Thrive.',
  statement: 'We want mental health conversations to feel more approachable, informed and connected to the realities of people and families in Uganda and across Africa.',
  cards: [
    'Education without stigma | Share accessible information that encourages understanding rather than fear or judgement.',
    'Support with dignity | Help people discover practical support options and pathways to qualified care.',
    'Connection with care | Encourage supportive relationships and communities with safety, privacy and clear boundaries.'
  ].join('\n'),
  partnerTitle: 'In partnership with SIITA Nest Mother’s Love Home',
  partnerText: 'Mind Your Mind works in partnership with SIITA Nest Mother’s Love Home in Jinja, Uganda, a children’s home founded by Alice Kisolo that provides shelter, food, medical care, education and emotional and spiritual support to children. Together we aim to make clear, respectful mental health information easier for families and communities to find.'
}
