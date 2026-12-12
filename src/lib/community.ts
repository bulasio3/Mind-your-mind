export const COMMUNITY_KEY = 'community.page'
export type CommunityContent = { heading: string; intro: string; cards: string; noticeTitle: string; noticeText: string; joinLabel: string; joinUrl: string }

/** Shown until an administrator saves their own wording. Cards: one per line as "Title | Description". */
export const communityDefaults: CommunityContent = {
  heading: 'What to expect from our community',
  intro: 'Our community is for people who want to listen, learn and encourage one another. You can take part at your own pace, and sharing is always your choice.',
  cards: [
    'Who it is for | Anyone who wants supportive conversation about everyday wellbeing, including people caring for someone else.',
    'What we talk about | Stress, emotions, relationships, grief, caregiving and small steps that help people cope.',
    'How we treat each other | Listen with respect, avoid judging, and ask before offering advice.',
    'Your privacy | Share only what you are comfortable with. Keep what others share to yourself, and remember that no group can guarantee confidentiality.',
    'What the community is not | It is not therapy, diagnosis or a crisis service, and members should not give medication advice.',
    'If you need more support | A qualified professional can help. You can start with our support directory.'
  ].join('\n'),
  noticeTitle: 'Joining is not open yet',
  noticeText: 'We are preparing group guidelines and moderators. Joining details will appear here when the groups are ready.',
  joinLabel: 'Join the community',
  joinUrl: ''
}
