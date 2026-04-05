import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

export type Article = {
  id: string
  slug: string
  category: string
  title_fr: string | null
  title_ar: string | null
  title_en: string | null
  title_es: string | null
  title_it: string | null
  title_nl: string | null
  content_fr: string | null
  content_ar: string | null
  content_en: string | null
  content_es: string | null
  content_it: string | null
  content_nl: string | null
  sources: any
  image_url: string | null
  published_at: string
  is_rtl: boolean
}