# Harbor & Hive Coworking (demo)

A demo website for a **made-up** coworking space. It shows how a real space can put
[OhMyDesk](https://ohmydesk.app) on its own website: booking, payments, office
requests (leads) and the member portal. Live at https://harborandhive.eu.

- Static site, [Astro](https://astro.build). No backend.
- Booking runs on the OhMyDesk demo space `harbor-hive-coworking` (test payments).
- `noindex` and `robots.txt` keep it out of search results.

## What it shows

| Page | OhMyDesk feature |
|---|---|
| Home | Popup buttons scoped to one plan type (`day_pass`, `flex`, `monthly`), floating "Book now" badge |
| Passes | Inline booking calendar (JS API) + side box that follows what the guest opens (`onSelectionChange`) |
| Meeting rooms | One button per room (`data-ohmydesk-room`) |
| Offices | One button per office (`data-ohmydesk-office`), the request becomes a lead |
| Visit us | Day pass trial + office request |
| How it works | Copy-paste guide for space owners |
| Every page | Member login link (portal), booking-completed event for analytics |

## Change the space

Everything that ties the site to OhMyDesk is in `src/config.ts`: the space slug,
brand color, and the room and office ids. Room and office ids come from
OhMyDesk → Booking page → Share & embed → What to embed. While an id is empty,
the button opens the full booking page on the right tab.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static files in dist/
```

## Deploy

A push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).
Pages source: **GitHub Actions**. Custom domain: `harborandhive.eu`.
DNS (Hostinger): four A records for `@` → 185.199.108.153, 185.199.109.153,
185.199.110.153, 185.199.111.153, and CNAME `www` → `bodrovphone.github.io`.
