export const TALK_KEY = 'talk.section'
export type Talk = { heading: string; intro: string; replyTime: string; fee: string; languages: string; steps: string; note: string }

/** Steps: one per line as "Title | Description". Empty details are hidden on the site. */
export const talkDefaults: Talk = {
  heading: 'Talk to someone',
  intro: 'No account and no sign-up. Contact us in the way that feels most comfortable.',
  replyTime: '', fee: '', languages: '',
  steps: ['Reach out | Send a WhatsApp message, call or email. A short hello is enough.',
    'Agree what suits you | We talk about what you need, a suitable time and any fee before you decide.',
    'Have your conversation | Speak with the right person, or get help finding other support.'].join('\n'),
  note: 'Messages and missed calls are not monitored for emergencies. If you or someone else is in immediate danger, do not wait for a reply.'
}
