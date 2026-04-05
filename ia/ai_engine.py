import feedparser
import re
import os
from supabase import create_client
from datetime import datetime, timezone

SUPABASE_URL = os.environ.get("SUPABASE_URL", "https://bqwxtfmghtzeosaofmcb.supabase.co")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxd3h0Zm1naHR6ZW9zYW9mbWNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxMjkyNzYsImV4cCI6MjA5MDcwNTI3Nn0.VXFEjz-2AMFWwWrpRKNTNZ9ThBmrrmQ6okeccMTOzhg")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

MAROC_KEYWORDS = [
    # Pays
    'maroc', 'marocain', 'marocaine', 'marocains', 'marocaines', 'morocco',
    'royaume', 'maghreb', 'chérifien',

    # Villes
    'rabat', 'casablanca', 'casa', 'marrakech', 'marrakesh',
    'fès', 'fez', 'tanger', 'agadir', 'oujda', 'meknès', 'meknes',
    'tétouan', 'laayoune', 'dakhla', 'kenitra', 'kénitra',
    'béni mellal', 'nador', 'settat', 'safi', 'el jadida',
    'mohammedia', 'khouribga', 'guelmim', 'errachidia', 'ouarzazate',

    # Politique & institutions
    'mohammed vi', 'roi du maroc', 'parlement', 'gouvernement marocain',
    'aziz akhannouch', 'akhannouch', 'nasser bourita', 'bourita',
    'abdelatif ouahbi', 'miraoui', 'conseil de gouvernement',
    'chambre des représentants', 'map', 'wali', 'préfecture',

    # Sport
    'lekjaa', 'frmf', 'wydad', 'raja', 'wac', 'rca',
    'lions de l\'atlas', 'équipe nationale', 'botola',
    'hakimi', 'ziyech', 'en-nesyri', 'mazraoui', 'ounahi',
    'amallah', 'saiss', 'aguerd', 'bono', 'regragui',
    'coupe du monde 2030', 'can 2025', 'can 2027',

    # Économie & finance
    'dirham', 'bank al-maghrib', 'bam', 'cgem', 'patronat marocain',
    'bourse de casablanca', 'ithmar', 'cdc maroc', 'cnss',
    'tanger med', 'offshoring', 'zones franches', 'ocp',
    'marsa maroc', 'attijariwafa', 'bmce', 'cih', 'bmci',
    'label vie', 'marjane', 'inwi', 'maroc telecom', 'orange maroc',

    # Tech & innovation
    'technopark', 'um6p', 'polytechnique maroc', 'startgate',
    '1337', 'morocco tech', 'digital morocco', 'maroc numeric',
    'hub africa', 'gitex africa',

    # Culture & société
    'amazigh', 'tamazight', 'darija', 'ramadan au maroc',
    'aid al fitr', 'aid al adha', 'moussem', 'fantasia',
    'artisanat marocain', 'zellige', 'medina', 'kasbah',
    'cuisine marocaine', 'couscous', 'tagine',
    'festival mawazine', 'jazzablanca', 'festival de fès',
    'marrakech du rire', 'fifm',

    # Arabe
    'المغرب', 'المغربي', 'الرباط', 'الدار البيضاء', 'مراكش',
    'فاس', 'طنجة', 'أكادير', 'الحكومة المغربية', 'الملك محمد',
]

def is_moroccan(title, summary):
    text = (title + ' ' + summary).lower()
    return any(kw in text for kw in MAROC_KEYWORDS)

RSS_FEEDS = {
    "sport": [
        "https://www.hespress.com/sport/feed",
        "https://le360.ma/sport/feed",
        "https://medias24.com/sport/feed",
    ],
    "politique": [
        "https://www.hespress.com/politique/feed",
        "https://telquel.ma/feed",
        "https://le360.ma/politique/feed",
    ],
    "economie": [
        "https://medias24.com/feed",
        "https://le360.ma/economie/feed",
        "https://www.hespress.com/economie/feed",
    ],
    "tech": [
        "https://telquel.ma/feed",
        "https://medias24.com/feed",
        "https://le360.ma/hi-tech/feed",
    ],
    "innovation": [
        "https://medias24.com/feed",
        "https://telquel.ma/feed",
        "https://le360.ma/hi-tech/feed",
    ],
    "culture": [
        "https://le360.ma/culture/feed",
        "https://www.hespress.com/culture/feed",
        "https://medias24.com/culture/feed",
    ],
}

def get_image(entry):
    if hasattr(entry, 'media_content') and entry.media_content:
        return entry.media_content[0].get('url')
    if hasattr(entry, 'media_thumbnail') and entry.media_thumbnail:
        return entry.media_thumbnail[0].get('url')
    if hasattr(entry, 'enclosures') and entry.enclosures:
        return entry.enclosures[0].get('href')
    return None

def create_slug(title):
    slug = title.lower()
    slug = re.sub(r'[àáâãäå]', 'a', slug)
    slug = re.sub(r'[éèêë]', 'e', slug)
    slug = re.sub(r'[îï]', 'i', slug)
    slug = re.sub(r'[ôö]', 'o', slug)
    slug = re.sub(r'[ùûü]', 'u', slug)
    slug = re.sub(r'[^a-z0-9]+', '-', slug)
    return slug[:80].strip('-')

def already_exists(slug):
    result = supabase.table("articles").select("id").eq("slug", slug).execute()
    return len(result.data) > 0

def run_pipeline():
    total = 0
    skipped = 0
    for category, feeds in RSS_FEEDS.items():
        print(f"\n🔍 Catégorie : {category}")
        for feed_url in feeds:
            try:
                feed = feedparser.parse(feed_url)
                source_name = feed.feed.get("title", feed_url)
                for entry in feed.entries[:10]:
                    title = entry.get("title", "").strip()
                    url = entry.get("link", "").strip()
                    if not title or not url:
                        continue

                    summary = entry.get("summary", "")[:300] if entry.get("summary") else ""
                    summary = re.sub(r'<[^>]+>', '', summary).strip()

                    if not is_moroccan(title, summary):
                        print(f"🚫 Hors Maroc : {title[:60]}")
                        skipped += 1
                        continue

                    slug = create_slug(title)
                    if already_exists(slug):
                        print(f"⏭️ Déjà en base : {title[:50]}")
                        continue

                    image_url = get_image(entry)

                    article = {
                        "slug": slug,
                        "category": category,
                        "source_name": source_name,
                        "source_url": url,
                        "title_fr": title,
                        "content_fr": summary,
                        "title_ar": title,
                        "content_ar": summary,
                        "title_en": title,
                        "content_en": summary,
                        "title_es": title,
                        "content_es": summary,
                        "title_it": title,
                        "content_it": summary,
                        "title_nl": title,
                        "content_nl": summary,
                        "image_url": image_url,
                        "published_at": datetime.now(timezone.utc).isoformat(),
                        "is_rtl": False,
                    }

                    supabase.table("articles").insert(article).execute()
                    print(f"✅ {title[:60]}")
                    total += 1

            except Exception as e:
                print(f"❌ Erreur {feed_url}: {e}")

    print(f"\n🎉 Pipeline terminé ! {total} ajoutés, {skipped} hors Maroc ignorés.")

if __name__ == "__main__":
    run_pipeline()