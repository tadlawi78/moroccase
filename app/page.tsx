import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import LanguageSwitcher from '@/components/LanguageSwitcher'

const CATEGORIES = ['sport', 'politique', 'culture', 'tech', 'innovation', 'economie']

const LABELS: Record<string, Record<string, string>> = {
  fr: { sport: 'Sport', politique: 'Politique', culture: 'Culture', tech: 'Tech', innovation: 'Innovation', economie: 'Economie' },
  ar: { sport: 'رياضة', politique: 'سياسة', culture: 'ثقافة', tech: 'تقنية', innovation: 'ابتكار', economie: 'اقتصاد' },
  en: { sport: 'Sport', politique: 'Politics', culture: 'Culture', tech: 'Tech', innovation: 'Innovation', economie: 'Economy' },
  es: { sport: 'Deporte', politique: 'Política', culture: 'Cultura', tech: 'Tecnología', innovation: 'Innovación', economie: 'Economía' },
  it: { sport: 'Sport', politique: 'Politica', culture: 'Cultura', tech: 'Tecnologia', innovation: 'Innovazione', economie: 'Economia' },
  nl: { sport: 'Sport', politique: 'Politiek', culture: 'Cultuur', tech: 'Tech', innovation: 'Innovatie', economie: 'Economie' },
}

const UI: Record<string, Record<string, string>> = {
  fr: { all: 'Toutes', tagline: "L'actualité du Maroc en temps réel", read: 'Lire →', noArticle: 'Aucun article pour le moment', noArticleSub: 'Lancez le moteur IA pour générer les premiers articles', footer: "L'actualité du Maroc en 6 langues · Propulsé par l'IA" },
  ar: { all: 'الكل', tagline: 'أخبار المغرب في الوقت الفعلي', read: 'اقرأ →', noArticle: 'لا توجد مقالات حالياً', noArticleSub: 'شغّل محرك الذكاء الاصطناعي', footer: 'أخبار المغرب بـ 6 لغات · مدعوم بالذكاء الاصطناعي' },
  en: { all: 'All', tagline: 'Morocco News in Real Time', read: 'Read →', noArticle: 'No articles yet', noArticleSub: 'Launch the AI engine to generate the first articles', footer: 'Morocco News in 6 Languages · Powered by AI' },
  es: { all: 'Todas', tagline: 'Noticias de Marruecos en tiempo real', read: 'Leer →', noArticle: 'Sin artículos por ahora', noArticleSub: 'Lanza el motor IA', footer: 'Noticias de Marruecos en 6 idiomas · Impulsado por IA' },
  it: { all: 'Tutte', tagline: 'Notizie dal Marocco in tempo reale', read: 'Leggi →', noArticle: 'Nessun articolo per ora', noArticleSub: "Avvia il motore IA", footer: 'Notizie dal Marocco in 6 lingue · Powered by IA' },
  nl: { all: 'Alle', tagline: 'Marokko Nieuws in real time', read: 'Lees →', noArticle: 'Nog geen artikelen', noArticleSub: 'Start de AI-motor', footer: 'Marokko Nieuws in 6 talen · Aangedreven door AI' },
}

const COLORS: Record<string, string> = {
  sport: 'bg-red-600', politique: 'bg-yellow-700', culture: 'bg-purple-800', tech: 'bg-zinc-700', innovation: 'bg-blue-700', economie: 'bg-amber-700'
}

const DATE_LOCALES: Record<string, string> = {
  fr: 'fr-FR', ar: 'ar-MA', en: 'en-US', es: 'es-ES', it: 'it-IT', nl: 'nl-NL'
}

function MoroccaseLogo({ tagline }: { tagline: string }) {
  return (
    <div className="flex items-center gap-3">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="23" fill="#1a1a1a" stroke="#C9A84C" strokeWidth="1.5"/>
        <polygon points="24,8 26.5,18 36,18 28.5,24.5 31,34.5 24,28.5 17,34.5 19.5,24.5 12,18 21.5,18" fill="#C9A84C"/>
        <circle cx="24" cy="24" r="4" fill="#1a1a1a"/>
        <circle cx="24" cy="24" r="2" fill="#C9A84C"/>
      </svg>
      <div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-none" style={{fontFamily: 'Georgia, serif', letterSpacing: '-1px'}}>
          MOROCCASE
        </h1>
        <div className="flex items-center gap-2 mt-0.5">
          <div className="h-px w-6 bg-yellow-500"></div>
          <p className="text-xs text-yellow-500 uppercase tracking-widest font-semibold">{tagline}</p>
          <div className="h-px w-6 bg-yellow-500"></div>
        </div>
      </div>
    </div>
  )
}

export default async function Home({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: langParam } = await searchParams
  const lang = langParam || 'fr'
  const t = UI[lang] || UI['fr']
  const labels = LABELS[lang] || LABELS['fr']

  const { data: articles } = await supabase
    .from('articles').select('*').order('published_at', { ascending: false }).limit(20)

  const hero = articles?.[0]
  const rest = articles?.slice(1) || []

  return (
    <main className="min-h-screen" style={{background: '#0f0f0f'}} dir={lang === 'ar' ? 'rtl' : 'ltr'}>

      <div style={{background: '#C9A84C'}} className="py-1 px-4"></div>

      <header className="px-4 py-6" style={{background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)', borderBottom: '2px solid #C9A84C'}}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <MoroccaseLogo tagline={t.tagline} />
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded border border-red-600">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              <span className="text-red-500 text-xs font-bold uppercase tracking-wider">Live</span>
            </div>
            <LanguageSwitcher currentLang={lang} />
          </div>
        </div>
      </header>

      <nav style={{background: '#1a1a1a', borderBottom: '1px solid #333'}}>
        <div className="max-w-7xl mx-auto flex overflow-x-auto">
          <Link href={'/?lang=' + lang}
            className="px-5 py-3 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors"
            style={{color: '#C9A84C', borderBottom: '2px solid #C9A84C'}}>
            {t.all}
          </Link>
          {CATEGORIES.map(cat => (
            <Link key={cat} href={'/categorie/' + cat + '?lang=' + lang}
              className="px-5 py-3 text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-white whitespace-nowrap transition-colors">
              {labels[cat]}
            </Link>
          ))}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {!articles || articles.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-8xl font-black text-gray-800" style={{fontFamily: 'Georgia, serif'}}>MOROCCASE</p>
            <p className="text-xl mt-4 text-gray-400">{t.noArticle}</p>
            <p className="text-sm mt-2 text-gray-600">{t.noArticleSub}</p>
          </div>
        ) : (
          <>
            {hero && (
              <a href={hero.source_url || '#'} target="_blank" rel="noopener noreferrer">
                <div className="relative rounded-xl overflow-hidden mb-8 group cursor-pointer h-96 md:h-[520px]" style={{border: '1px solid #333'}}>
                  {hero.image_url && (
                    <img src={hero.image_url} alt="" className="w-full h-full object-cover opacity-50 group-hover:opacity-40 transition-opacity"/>
                  )}
                  <div className="absolute inset-0" style={{background: 'linear-gradient(to top, #0f0f0f 0%, rgba(0,0,0,0.4) 50%, transparent 100%)'}}/>
                  <div className="absolute top-4 left-6 right-6 flex items-center gap-3">
                    <div className="h-px flex-1" style={{background: '#C9A84C', opacity: 0.5}}></div>
                    <span className="text-xs uppercase tracking-widest" style={{color: '#C9A84C'}}>À la une</span>
                    <div className="h-px flex-1" style={{background: '#C9A84C', opacity: 0.5}}></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                    <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-white rounded mb-4 ${COLORS[hero.category] || 'bg-red-600'}`}>
                      {labels[hero.category]}
                    </span>
                    <h2 className="text-3xl md:text-5xl text-white leading-tight group-hover:text-yellow-400 transition-colors font-black" style={{fontFamily: 'Georgia, serif'}}>
                      {hero.title_fr}
                    </h2>
                    <p className="text-gray-400 mt-3 text-sm md:text-base line-clamp-2">
                      {hero.content_fr?.substring(0, 150)}...
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="h-px w-8" style={{background: '#C9A84C'}}></div>
                      <span className="text-xs font-bold uppercase tracking-wider" style={{color: '#C9A84C'}}>{t.read}</span>
                    </div>
                  </div>
                </div>
              </a>
            )}

            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {rest.map(article => (
                  <a key={article.id} href={article.source_url || '#'} target="_blank" rel="noopener noreferrer">
                    <div className="rounded-xl overflow-hidden hover:shadow-2xl transition-all cursor-pointer group" style={{background: '#1a1a1a', border: '1px solid #2a2a2a'}}>
                      {article.image_url && (
                        <div className="overflow-hidden h-44">
                          <img src={article.image_url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"/>
                        </div>
                      )}
                      <div className="p-5">
                        <span className={`inline-block px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white rounded mb-3 ${COLORS[article.category] || 'bg-red-600'}`}>
                          {labels[article.category]}
                        </span>
                        <h2 className="font-bold text-white line-clamp-2 text-base leading-snug group-hover:text-yellow-400 transition-colors" style={{fontFamily: 'Georgia, serif'}}>
                          {article.title_fr}
                        </h2>
                        <p className="text-gray-500 text-xs mt-2 line-clamp-2">
                          {article.content_fr?.substring(0, 100)}...
                        </p>
                        <div className="flex items-center justify-between mt-4 pt-3" style={{borderTop: '1px solid #2a2a2a'}}>
                          <p className="text-xs text-gray-600">
                            {new Date(article.published_at).toLocaleDateString(DATE_LOCALES[lang] || 'fr-FR')}
                          </p>
                          <span className="text-xs font-bold group-hover:underline" style={{color: '#C9A84C'}}>{t.read}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <footer className="mt-16 py-10 px-4" style={{background: '#0a0a0a', borderTop: '1px solid #C9A84C'}}>
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <MoroccaseLogo tagline={t.tagline} />
          </div>
          <div className="h-px w-24 mx-auto my-4" style={{background: '#C9A84C'}}></div>
          <p className="text-xs uppercase tracking-widest text-gray-600">{t.footer}</p>
        </div>
      </footer>

    </main>
  )
}