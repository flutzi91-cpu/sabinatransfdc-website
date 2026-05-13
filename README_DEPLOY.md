# SabinaTransFDC Website – Deploy Guide

Website bilingv RO/EN pentru SabinaTransFDC Company SRL.

## Ce include proiectul

- Website React/Vite complet
- Design modern corporate
- Animații flotă / faruri / reflexii
- Formular ofertă către `contact@sabinafdc.com`
- Pagini legale: Privacy, Cookies, Terms
- SEO de bază: title, description, robots.txt, sitemap.xml, OG image
- Imagini optimizate în `public/images/`
- Config pentru Vercel și Netlify

## Local preview

```bash
npm install
npm run dev
```

## Build final

```bash
npm run build
npm run preview
```

## Deploy pe Vercel

1. Urcă folderul într-un repository GitHub.
2. Intră în Vercel și importă repository-ul.
3. Framework: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. După deploy, intră la Project Settings > Domains.
7. Adaugă `sabinafdc.com` și `www.sabinafdc.com`.
8. Setează DNS la registrar conform instrucțiunilor afișate de Vercel.

## Deploy pe Netlify

1. Urcă folderul într-un repository GitHub.
2. Importă proiectul în Netlify.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Adaugă domeniul `sabinafdc.com` din Domain management.
6. Setează DNS conform instrucțiunilor Netlify.

## După publicare

- Testează site-ul pe mobil și desktop.
- Testează RO/EN.
- Testează formularul de ofertă.
- Verifică `https://sabinafdc.com/sitemap.xml`.
- Adaugă site-ul în Google Search Console.
- Actualizează Google Business Profile cu `https://sabinafdc.com`.

## Notă legală

Textele juridice incluse sunt modele orientative. Site-ul include Google Analytics 4 pentru `sabinafdc.com` cu Measurement ID `G-WEE7MHETH1`, activat prin bannerul de consimțământ. Înainte de publicarea finală, firma ar trebui să verifice Politica de confidențialitate, Politica cookies și Termenii și condițiile cu un specialist, mai ales dacă se adaugă alte instrumente de tracking.
