# Annuaire Quartier des Hôpitaux — Frontend Next.js

Frontend public SEO (Next.js 16 App Router) consommant l'API REST du backoffice Laravel (`annuaire-backoffice-laravel`).

## Installation locale

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configurer `NEXT_PUBLIC_API_URL` dans `.env.local` (ex. `http://127.0.0.1:8000/api/v1` en local ou `https://api.quartierdeshopitaux.ma/api/v1` en production).

## Build production

```bash
npm run build
npm start
```
