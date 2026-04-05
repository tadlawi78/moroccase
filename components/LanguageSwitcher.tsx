'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const LANGUAGES = [
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'ar', label: 'العربية', short: 'AR' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'it', label: 'Italiano', short: 'IT' },
  { code: 'nl', label: 'Nederlands', short: 'NL' },
]

export default function LanguageSwitcher({ currentLang = 'fr', articleSlug }: { currentLang?: string, articleSlug?: string }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const current = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0]

  function selectLang(code: string) {
    setOpen(false)
    if (articleSlug) {
      router.push('/article/' + articleSlug + '?lang=' + code)
    } else {
      router.push('/?lang=' + code)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white border-opacity-40 hover:bg-white hover:bg-opacity-10 transition-all"
      >
        <div className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center font-bold text-white text-sm">
          {current.short}
        </div>
        <span className="text-white text-sm font-medium hidden sm:block">{current.label}</span>
        <svg className="w-3 h-3 text-white opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
         <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-2xl z-[9999] overflow-hidden border border-gray-100">
            <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Langue</p>
            </div>
            {LANGUAGES.map(function(l) {
              return (
                <button
                  key={l.code}
                  onClick={() => selectLang(l.code)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                    l.code === currentLang
                      ? 'bg-red-50 text-red-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    l.code === currentLang ? 'bg-red-700 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {l.short}
                  </div>
                  <span>{l.label}</span>
                  {l.code === currentLang && (
                    <span className="ml-auto text-red-500 text-xs">✓</span>
                  )}
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}