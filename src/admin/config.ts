import { supabase } from '../lib/supabase'
import { CONTACT_KEY, emptyContact } from '../lib/contact'
import { TRUST_KEY, emptyTrust } from '../lib/trust'
import { URGENT_KEY, emptyUrgent } from '../lib/urgentHelp'
import { ABOUT_KEY, aboutDefaults } from '../lib/about'
import { COMMUNITY_KEY, communityDefaults } from '../lib/community'
import { TALK_KEY, talkDefaults } from '../lib/talk'
import { COUNSELLOR_KEY, emptyNote } from '../lib/counsellor'
import { slugify, type CrudConfig, type FieldDef, type Row } from './kit'

export type SettingsDef = { key: string; defaults: Row; fields: FieldDef[]; intro?: string }
const t = (key: string, label: string, kind: FieldDef['kind'] = 'text', extra: Partial<FieldDef> = {}): FieldDef => ({ key, label, kind, ...extra })

export const SETTINGS: Record<string, SettingsDef> = {
  contact: { key: CONTACT_KEY, defaults: emptyContact, intro: 'These details appear on the Contact page, the Privacy page, the footer and the Talk to someone section. Anything left empty stays hidden.', fields: [
    t('email', 'Email', 'email'), t('phone', 'Telephone', 'tel'),
    t('whatsapp', 'WhatsApp number', 'tel', { help: 'Include the country code, for example +256 7XX XXX XXX. A number starting with 0 will not open the right chat.' }),
    t('whatsappMessage', 'WhatsApp starting message', 'text', { help: 'Optional. Pre-fills the chat when someone taps the WhatsApp button.' }),
    t('address', 'Address'), t('hours', 'Opening hours'),
    t('facebook', 'Facebook page link', 'url', { help: 'Must start with https://' }), t('instagram', 'Instagram link', 'url', { help: 'Must start with https://' })] },
  trust: { key: TRUST_KEY, defaults: emptyTrust, intro: 'Short statements shown under the top of the homepage. Only write what is true. Leave a box empty to hide it.', fields: [
    t('whoWeAre', 'Who runs this site', 'area', { rows: 2, help: 'One short sentence, for example the partnership with SIITA Nest Mother’s Love Home.' }),
    t('reviewedBy', 'Content review', 'area', { rows: 2, help: 'Only if a qualified professional really reviews the content. Include their role and the review date.' })] },
  urgent: { key: URGENT_KEY, defaults: emptyUrgent, intro: 'Public at /urgent-help. Only add a number after you have called it and confirmed it, and recheck regularly.', fields: [
    t('intro', 'Introduction', 'area', { rows: 3 }),
    t('lines', 'Help lines', 'area', { rows: 6, help: 'One per line, written as: Name | Number | Hours | Note' }),
    t('afterHours', 'Where to go at night or on weekends', 'area', { rows: 3 }),
    t('reviewed', 'Numbers last checked on', 'text', { help: 'For example, 12 Dec 2026' })] },
  about: { key: ABOUT_KEY, defaults: aboutDefaults, intro: 'Public at /about. Only write what is true, especially about partners.', fields: [
    t('heading', 'Heading'), t('statement', 'Opening statement', 'area', { rows: 3 }),
    t('cards', 'Value cards', 'area', { rows: 6, help: 'One per line, written as: Title | Description' }),
    t('partnerTitle', 'Partnership heading'), t('partnerText', 'Partnership text', 'area', { rows: 5, help: 'Leave empty to hide the partnership box.' })] },
  community: { key: COMMUNITY_KEY, defaults: communityDefaults, intro: 'Public at /community. Add the join link only once your moderators and group rules are ready.', fields: [
    t('heading', 'Heading'), t('intro', 'Introduction', 'area', { rows: 3 }),
    t('cards', 'Detail cards', 'area', { rows: 7, help: 'One per line, written as: Title | Description' }),
    t('noticeTitle', 'Notice about joining: title'), t('noticeText', 'Notice about joining: text', 'area', { rows: 3 }),
    t('joinLabel', 'Join button text'), t('joinUrl', 'Join link', 'url', { help: 'For example a WhatsApp invite. The button stays hidden until you add one.' })] },
  talk: { key: TALK_KEY, defaults: talkDefaults, intro: 'Phone, WhatsApp, email and hours come from Contact details. Empty boxes are hidden.', fields: [
    t('heading', 'Heading'), t('intro', 'Introduction', 'area', { rows: 2 }), t('replyTime', 'Usual reply time'), t('fee', 'Fee (or “Free”)'), t('languages', 'Languages'),
    t('steps', 'How it works', 'area', { rows: 5, help: 'One step per line, written as: Title | Description' }), t('note', 'Safety note', 'area', { rows: 3 })] },
  counsellor: { key: COUNSELLOR_KEY, defaults: emptyNote, intro: 'Upload her photo under Website images (“Homepage counsellor photo”). Publish her article as a Featured read, then choose it here. Leave the name or comment empty to hide this section.', fields: [
    t('name', 'Name'), t('role', 'Role'), t('comment', 'Her comment', 'area', { rows: 4, max: 400 })] }
}

/* ---------- content types ---------- */
const now = () => new Date().toISOString()
const must = (cond: unknown, message: string) => { if (!cond) throw new Error(message) }
const statusBadge = (r: Row) => r.status === 'published' ? { label: 'Published', variant: 'success' as const } : { label: 'Draft', variant: 'neutral' as const }
const STATUS: FieldDef = { key: 'status', label: 'Status', kind: 'select', options: [{ value: 'draft', label: 'Draft (hidden)' }, { value: 'published', label: 'Published' }] }
const ORDER: FieldDef = { key: 'sort_order', label: 'Display order', kind: 'number', help: 'Lower numbers appear first.' }
const publishPatch = (r: Row, next: 'draft' | 'published') => ({ status: next, published_at: next === 'published' ? (r.published_at || now()) : null })

export const stories: CrudConfig = {
  table: 'stories', noun: 'Story', plural: 'Stories', order: [{ col: 'updated_at', asc: false }],
  intro: 'Only published stories appear publicly. Confirm consent and complete safeguarding checks before publishing.',
  blank: { title: '', excerpt: '', content: '', author_label: 'Mind Your Mind', status: 'draft', consent_confirmed: false, cover_image_url: null },
  fields: [
    { key: 'title', label: 'Title', required: true }, { key: 'excerpt', label: 'Short summary', kind: 'area', rows: 2, max: 260, required: true },
    { key: 'content', label: 'Story', kind: 'area', rows: 10, required: true }, { key: 'author_label', label: 'Display name', max: 80 } as FieldDef,
    { key: 'consent_confirmed', label: 'Informed permission obtained', kind: 'check', help: 'I confirm informed permission has been obtained and identifying details have been reviewed.' }, STATUS],
  fileLabel: 'Cover image',
  toDraft: r => ({ ...r }),
  title: r => r.title, subtitle: r => r.excerpt, badge: statusBadge,
  toggle: (r, next) => next === 'published' && !r.consent_confirmed ? 'Consent confirmation is required. Edit this story first.' : publishPatch(r, next),
  toRow: async (d, { existing, items, file }) => {
    must(d.title.trim() && d.excerpt.trim() && d.content.trim(), 'Complete the title, summary and story.')
    must(d.status !== 'published' || d.consent_confirmed, 'Confirm informed permission before publishing.')
    let imageUrl = d.cover_image_url ?? null
    if (file) {
      must(file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024, 'Choose an image up to 5 MB.')
      const path = crypto.randomUUID() + '.' + (file.name.split('.').pop() || 'jpg')
      const { error } = await supabase!.storage.from('story-images').upload(path, file)
      if (error) throw error
      imageUrl = supabase!.storage.from('story-images').getPublicUrl(path).data.publicUrl
    }
    const base = slugify(d.title) || 'story'
    const slug = existing?.slug ?? (items.some(i => i.slug === base) ? base + '-' + crypto.randomUUID().slice(0, 4) : base)
    return { title: d.title.trim(), slug, excerpt: d.excerpt.trim(), content: d.content.trim(), author_label: (d.author_label ?? '').trim() || 'Mind Your Mind',
      status: d.status, consent_confirmed: d.consent_confirmed, cover_image_url: imageUrl, published_at: d.status === 'published' ? (existing?.published_at || now()) : null }
  }
}

const ANSWER_CATEGORIES = ['Everyday wellbeing', 'Stress & everyday wellbeing', 'Anxiety & mood', 'Relationships & support', 'Grief & loss', 'Finding support', 'Family & development', 'Recovery & support']
export const answers: CrudConfig = {
  table: 'answers', noun: 'Answer', plural: 'Answers', order: [{ col: 'sort_order' }, { col: 'created_at', asc: false }],
  blank: { title: '', category: 'Everyday wellbeing', excerpt: '', answer_content: '', author_label: 'Mind Your Mind editorial team', author_credentials: '', reviewer_label: '', reviewer_credentials: '', status: 'draft', sort_order: 0 },
  fields: [
    { key: 'title', label: 'Question / title', required: true }, { key: 'category', label: 'Category', kind: 'select', options: ANSWER_CATEGORIES },
    { key: 'excerpt', label: 'Short summary', kind: 'area', rows: 2, max: 320, required: true },
    { key: 'answer_content', label: 'Full answer', kind: 'area', rows: 12, required: true, help: 'Separate paragraphs with a blank line. Use ## Heading on its own line for section headings. Include practical next steps and when to seek professional help. Do not diagnose or promise outcomes.' },
    { key: 'author_label', label: 'Author / contributor' }, { key: 'author_credentials', label: 'Author credentials (optional)' },
    { key: 'reviewer_label', label: 'Professional reviewer (optional)' }, { key: 'reviewer_credentials', label: 'Reviewer credentials (optional)' }, ORDER, STATUS],
  toDraft: r => ({ ...r }), title: r => r.title, subtitle: r => r.category, badge: statusBadge, toggle: publishPatch,
  toRow: (d, { existing }) => {
    must(d.title.trim() && d.excerpt.trim() && d.answer_content.trim(), 'Complete the question, short summary and full answer.')
    return { title: d.title.trim(), slug: existing?.slug ?? slugify(d.title), category: d.category, excerpt: d.excerpt.trim(), answer_content: d.answer_content.trim(),
      author_label: d.author_label.trim() || 'Mind Your Mind editorial team', author_credentials: d.author_credentials.trim(), reviewer_label: d.reviewer_label.trim(), reviewer_credentials: d.reviewer_credentials.trim(),
      status: d.status, sort_order: Number(d.sort_order) || 0, published_at: d.status === 'published' ? (existing?.published_at || now()) : null }
  }
}

const KIND_LABEL: Record<string, string> = { test: 'Mental health test', read: 'Featured read', therapy: 'Therapy & treatment type' }
export const resources: CrudConfig = {
  table: 'homepage_resources', noun: 'Card', plural: 'Cards', order: [{ col: 'resource_type' }, { col: 'sort_order' }, { col: 'created_at', asc: false }],
  intro: 'The therapy types, featured reads and mental health tests shown on the homepage.',
  filter: { key: 'resource_type', label: 'Show', options: Object.entries(KIND_LABEL).map(([value, label]) => ({ value, label })) },
  blank: { resource_type: 'read', title: '', category: 'Everyday wellbeing', excerpt: '', content: '', promptsText: '', author_label: 'Mind Your Mind editorial team', reviewer_label: '', status: 'draft', sort_order: 0 },
  fields: [
    { key: 'resource_type', label: 'Type', kind: 'select', options: Object.entries(KIND_LABEL).map(([value, label]) => ({ value, label })) },
    { key: 'title', label: 'Title', required: true }, { key: 'category', label: 'Category', required: true },
    { key: 'excerpt', label: 'Short description', kind: 'area', rows: 2, max: 360, required: true },
    { key: 'content', label: 'Full content', kind: 'area', rows: 10, required: true, help: 'Separate paragraphs with a blank line. Use ## Heading on its own line for section headings. Keep it educational, accurate and non-stigmatising.' },
    { key: 'promptsText', label: 'Reflection questions', kind: 'area', rows: 6, show: d => d.resource_type === 'test', help: 'One per line. Use gentle reflection prompts, never a diagnosis or clinical score.' },
    { key: 'author_label', label: 'Author / contributor' }, { key: 'reviewer_label', label: 'Professional reviewer (optional)' }, ORDER, STATUS],
  toDraft: r => ({ ...r, promptsText: Array.isArray(r.prompts) ? r.prompts.join('\n') : '' }),
  title: r => r.title, subtitle: r => KIND_LABEL[r.resource_type] + ' · ' + r.category, badge: statusBadge, toggle: publishPatch,
  toRow: (d, { existing }) => {
    must(d.title.trim() && d.excerpt.trim() && d.content.trim(), 'Complete the title, summary and full content.')
    const prompts = d.resource_type === 'test' ? String(d.promptsText).split('\n').map(x => x.trim()).filter(Boolean) : []
    must(d.resource_type !== 'test' || prompts.length >= 2, 'Add at least two reflection prompts for a test.')
    return { resource_type: d.resource_type, title: d.title.trim(), slug: existing?.slug ?? slugify(d.title), category: d.category, excerpt: d.excerpt.trim(), content: d.content.trim(), prompts,
      author_label: d.author_label.trim() || 'Mind Your Mind editorial team', reviewer_label: d.reviewer_label.trim(), status: d.status, sort_order: Number(d.sort_order) || 0,
      published_at: d.status === 'published' ? (existing?.published_at || now()) : null }
  }
}

export const topics: CrudConfig = {
  table: 'knowledge_topics', noun: 'Topic', plural: 'Topics', order: [{ col: 'sort_order' }, { col: 'created_at' }],
  blank: { title: '', description: '', category: 'Everyday wellbeing', overview: '', signs: '', factors: '', support: '', icon: 'Heart', status: 'draft', sort_order: 0 },
  fields: [
    { key: 'title', label: 'Topic title', required: true }, { key: 'description', label: 'Short description', kind: 'area', rows: 2, max: 260, required: true },
    { key: 'category', label: 'Category', kind: 'select', options: ['Everyday wellbeing', 'Mental health', 'Family & development', 'Relationships', 'Recovery & support'] },
    { key: 'icon', label: 'Icon', kind: 'select', options: ['Heart', 'Brain', 'Sparkles', 'Sprout', 'HeartHandshake', 'UsersRound', 'BookOpen', 'ShieldCheck'] },
    { key: 'overview', label: 'Overview', kind: 'area', rows: 4, required: true }, { key: 'signs', label: 'What someone might experience', kind: 'area', rows: 4, required: true },
    { key: 'factors', label: 'What can contribute?', kind: 'area', rows: 4, required: true }, { key: 'support', label: 'Finding support / next steps', kind: 'area', rows: 4, required: true }, ORDER, STATUS],
  toDraft: r => ({ ...r }), title: r => r.title, subtitle: r => r.category, badge: statusBadge,
  toggle: (_r, next) => ({ status: next }),
  toRow: (d, { existing }) => {
    must(['title', 'description', 'overview', 'signs', 'factors', 'support'].every(k => String(d[k]).trim()), 'Complete all topic fields before saving.')
    return { title: d.title.trim(), slug: existing?.slug ?? slugify(d.title), description: d.description.trim(), category: d.category, overview: d.overview.trim(), signs: d.signs.trim(),
      factors: d.factors.trim(), support: d.support.trim(), icon: d.icon, status: d.status, sort_order: Number(d.sort_order) || 0 }
  }
}

const PROVIDER_TYPES = ['Counsellor', 'Clinical psychologist', 'Psychiatrist', 'Medical practitioner', 'Child & adolescent service', 'Addiction & recovery service', 'Psychiatric nursing / community team', 'Hospital / clinic', 'Support organisation']
const PROVIDER_KEYS = ['name', 'provider_type', 'description', 'services', 'city', 'district', 'address', 'phone', 'email', 'website', 'fees', 'referral_info', 'qualifications', 'verification_status', 'status', 'verification_notes']
export const directory: CrudConfig = {
  table: 'support_providers', noun: 'Provider', plural: 'Providers', order: [{ col: 'updated_at', asc: false }],
  intro: 'Only add information supplied by the provider or confirmed from a reliable source. Do not mark credentials verified until documentary checks are complete.',
  blank: { name: '', provider_type: 'Counsellor', description: '', services: '', city: '', district: '', address: '', phone: '', email: '', website: '', fees: '', referral_info: '', qualifications: '', verification_status: 'pending', status: 'draft', verification_notes: '' },
  fields: [
    { key: 'name', label: 'Provider / organisation name', required: true }, { key: 'provider_type', label: 'Service type', kind: 'select', options: PROVIDER_TYPES },
    { key: 'description', label: 'Description', kind: 'area', rows: 3, required: true }, { key: 'services', label: 'Services offered', kind: 'area', rows: 2 },
    { key: 'city', label: 'City / town', required: true }, { key: 'district', label: 'District', required: true }, { key: 'address', label: 'Physical address' },
    { key: 'phone', label: 'Public phone', kind: 'tel' }, { key: 'email', label: 'Public email', kind: 'email' }, { key: 'website', label: 'Website', kind: 'url', help: 'Must start with https://' },
    { key: 'fees', label: 'Fees / payment information' }, { key: 'referral_info', label: 'Referral / appointment information', kind: 'area', rows: 2 },
    { key: 'qualifications', label: 'Qualifications / registration details checked', kind: 'area', rows: 2 },
    { key: 'verification_notes', label: 'Internal verification notes (not public)', kind: 'area', rows: 2 },
    { key: 'verification_status', label: 'Verification', kind: 'select', options: [{ value: 'pending', label: 'Pending' }, { value: 'verified', label: 'Verified' }, { value: 'rejected', label: 'Rejected' }] },
    { key: 'status', label: 'Publication', kind: 'select', help: 'Only verified providers can be published.', options: [{ value: 'draft', label: 'Draft (hidden)' }, { value: 'published', label: 'Published' }] }],
  toDraft: r => Object.fromEntries(PROVIDER_KEYS.map(k => [k, r[k] ?? ''])),
  title: r => r.name, subtitle: r => r.provider_type + ' · ' + r.city + ', ' + r.district,
  badge: r => r.status === 'published' ? { label: 'Published', variant: 'success' } : r.verification_status === 'verified' ? { label: 'Verified, hidden', variant: 'info' } : r.verification_status === 'rejected' ? { label: 'Rejected', variant: 'error' } : { label: 'Pending', variant: 'warning' },
  toggle: (r, next) => next === 'published' && r.verification_status !== 'verified' ? 'Only verified providers can be published.' : { status: next },
  toRow: (d, { existing, userId }) => {
    must(d.name.trim() && d.description.trim() && d.city.trim() && d.district.trim(), 'Complete the provider name, description, city and district.')
    must(d.status !== 'published' || d.verification_status === 'verified', 'Only verified providers can be published.')
    const stillVerified = d.verification_status === 'verified' && existing?.verification_status === 'verified'
    return { ...d, name: d.name.trim(),
      verified_by: d.verification_status === 'verified' ? (stillVerified ? existing!.verified_by : userId) : null,
      verified_at: d.verification_status === 'verified' ? (stillVerified ? existing!.verified_at : now()) : null }
  }
}
