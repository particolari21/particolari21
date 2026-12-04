// Inserisce nei metadati l'indirizzo pubblico del sito (serve in forma assoluta per
// anteprime social, canonical e dati strutturati) senza scriverlo a mano nel codice.
//
// L'indirizzo viene letto, in quest'ordine, da:
//   1. VITE_SITE_URL                    (impostabile su Vercel: Settings → Environment Variables)
//   2. VERCEL_PROJECT_PRODUCTION_URL    (fornita da Vercel in automatico durante la build)
// Se nessuna delle due è presente (es. in locale) il sito funziona comunque:
// l'immagine social usa un percorso relativo e canonical / dati strutturati non vengono inseriti.

const SOCIAL = [
  'https://www.instagram.com/particolari21?igsh=dnIzaDZzZGN1dTN6',
  'https://www.tiktok.com/@particolari21?_r=1&_t=ZG-9Bubzkjzc2h',
  'https://www.facebook.com/share/18kQPC8DuR/',
  'https://makerworld.com/it/@Particolari21',
];

export function resolveSiteUrl(env = process.env) {
  let raw = (env.VITE_SITE_URL || '').trim();
  if (!raw && env.VERCEL_PROJECT_PRODUCTION_URL) {
    raw = `https://${env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`;
  }
  if (raw && !/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  return raw.replace(/\/+$/, '');
}

export function applySiteMeta(html, siteUrl) {
  const out = html.replaceAll('__SITE_URL__', siteUrl);
  if (!siteUrl) return out;

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Particolari 21',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/icon-512.png`,
    description: 'Oggetti stampati in 3D: sculture, decorazioni e oggetti funzionali.',
    sameAs: SOCIAL,
  };
  const extra = [
    `<link rel="canonical" href="${siteUrl}/">`,
    `<meta property="og:url" content="${siteUrl}/">`,
    `<script type="application/ld+json">${JSON.stringify(organization).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
  return out.replace('</head>', `${extra}\n</head>`);
}

export default function siteMeta() {
  return {
    name: 'particolari21-site-meta',
    transformIndexHtml: {
      // "pre": gira prima che Vite analizzi gli URL dell'HTML
      order: 'pre',
      handler(html) {
        return applySiteMeta(html, resolveSiteUrl());
      },
    },
  };
}
