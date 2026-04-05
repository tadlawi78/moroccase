import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import LanguageSwitcher from '@/components/LanguageSwitcher'

const LABELS: Record<string, Record<string, string>> = {
  fr: { sport: 'Sport', politique: 'Politique', culture: 'Culture', tech: 'Tech', innovation: 'Innovation', economie: 'Economie' },
  ar: { sport: 'رياضة', politique: 'سياسة', culture: 'ثقافة', tech: 'تقنية', innovation: 'ابتكار', economie: 'اقتصاد' },
  en: { sport: 'Sport', politique: 'Politics', culture: 'Culture', tech: 'Tech', innovation: 'Innovation', economie: 'Economy' },
  es: { sport: 'Deporte', politique: 'Política', culture: 'Cultura', tech: 'Tecnología', innovation: 'Innovación', economie: 'Economía' },
  it: { sport: 'Sport', politique: 'Politica', culture: 'Cultura', tech: 'Tecnologia', innovation: 'Innovazione', economie: 'Economia' },
  nl: { sport: 'Sport', politique: 'Politiek', culture: 'Cultuur', tech: 'Tech', innovation: 'Innovatie', economie: 'Economie' },
}

const UI: Record<string, Record<string, string>> = {
  fr: { back: '← Retour', by: 'Par Moroccase ·', readTime: 'min de lecture', share: 'Partager' },
  ar: { back: 'رجوع →', by: 'بقلم موروكاس ·', readTime: 'دقائق قراءة', share: 'مشاركة' },
  en: { back: '← Back', by: 'By Moroccase ·', readTime: 'min read', share: 'Share' },
  es: { back: '← Volver', by: 'Por Moroccase ·', readTime: 'min de lectura', share: 'Compartir' },
  it: { back: '← Indietro', by: 'Di Moroccase ·', readTime: 'min di lettura', share: 'Condividi' },
  nl: { back: '← Terug', by: 'Door Moroccase ·', readTime: 'min lezen', share: 'Delen' },
}

const COLORS: Record<string, string> = {
  sport: 'bg-red-600', politique: 'bg-yellow-700', culture: 'bg-purple-800', tech: 'bg-zinc-700', innovation: 'bg-blue-700', economie: 'bg-amber-700'
}

const DATE_LOCALES: Record<string, string> = {
  fr: 'fr-FR', ar: 'ar-MA', en: 'en-US', es: 'es-ES', it: 'it-IT', nl: 'nl-NL'
}

function MoroccaseLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="23" fill="#1a1a1a" stroke="#C9A84C" strokeWidth="1.5"/>
        <polygon points="24,8 26.5,18 36,18 28.5,24.5 31,34.5 24,28.5 17,34.5 19.5,24.5 12,18 21.5,18" fill="#C9A84C"/>
        <circle cx="24" cy="24" r="4" fill="#1a1a1a"/>
        <circle cx="24" cy="24" r="2" fill="#C9A84C"/>