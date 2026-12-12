import { createClient } from '@supabase/supabase-js'
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined
export const isSupabaseConfigured = Boolean(url && key)
export const supabase = isSupabaseConfigured ? createClient(url!, key!, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null
export type Story = { id:string; title:string; slug:string; excerpt:string; content:string; cover_image_url:string|null; author_label:string; status:'draft'|'published'; consent_confirmed:boolean; published_at:string|null; created_at:string; updated_at:string }

export type KnowledgeTopic={id:string;title:string;slug:string;description:string;category:string;overview:string;signs:string;factors:string;support:string;icon:string;status:'draft'|'published';sort_order:number;created_at:string;updated_at:string}
