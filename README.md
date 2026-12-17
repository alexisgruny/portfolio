# Portfolio – Alexis Gruny

Portfolio bilingue (français / anglais) d'Alexis Gruny, développeur web fullstack basé à Tokyo.

En ligne : https://alexisgrunyportfolio.vercel.app (`/fr` par défaut, `/en` pour l'anglais)

## Stack

- Next.js 16 (App Router, pages générées statiquement)
- TypeScript, Tailwind CSS 4
- Resend pour le formulaire de contact

## Installation

```bash
git clone https://github.com/alexisgruny/portfolio.git
cd portfolio
npm install
npm run dev
```

Puis ouvrir http://localhost:3000 (redirige vers `/fr`).

Le formulaire de contact a besoin d'une clé Resend dans `.env.local` (et dans les variables d'environnement Vercel) :

```
RESEND_API_KEY=re_...
```

## Modifier le contenu

| Pour changer…                                  | Fichier                                         |
| ---------------------------------------------- | ----------------------------------------------- |
| Les textes (hero, projets, services, à propos…) | `src/dictionaries/fr.json` et `src/dictionaries/en.json` |
| L'e-mail, GitHub, Malt, l'URL du site          | `src/site.ts`                                   |
| Les projets (liens, stack, images)             | `PROJECTS` dans `src/app/[lang]/page.tsx`       |
| La liste des technologies                      | `STACK` dans `src/app/[lang]/page.tsx`          |
| La couleur d'accent                            | `--color-accent` dans `src/app/globals.css` (et `src/app/icon.svg`) |
| Les captures des projets                       | `public/projects/`                              |

Les deux fichiers de traduction doivent avoir exactement les mêmes clés : `npm run build` échoue sinon.

### Ajouter un projet

1. Ajouter la capture et le logo dans `public/projects/`.
2. Ajouter une entrée dans `PROJECTS` (`src/app/[lang]/page.tsx`) avec un `id`.
3. Ajouter les textes sous `projects.items.<id>` dans `fr.json` et `en.json`.

## Structure

```
src/
  proxy.ts                  redirige les URL sans langue vers /fr
  site.ts                   coordonnées et URL du site
  i18n/                     langues disponibles et chargement des dictionnaires
  dictionaries/             fr.json, en.json
  app/
    [lang]/layout.tsx       <html lang>, métadonnées SEO par langue
    [lang]/page.tsx         la page (hero, projets, services, à propos, contact)
    [lang]/opengraph-image.tsx  image de partage générée par langue
    global-not-found.tsx    page 404 bilingue
    actions.ts              envoi du formulaire (Resend, limité à 1 message/minute)
    sitemap.ts, robots.ts
```

## Scripts

- `npm run dev` : serveur de développement
- `npm run build` : build de production (vérifie aussi les types)
- `npm run lint` : ESLint
