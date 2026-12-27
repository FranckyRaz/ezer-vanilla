# Ezer Vanilla

Website for Ezer Vanilla, exporter of vanilla and spices from Madagascar.
Static site built with [Astro](https://astro.build), in French (default), English and Chinese.

## Run it

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production site in dist/
npm run check    # after a build: checks internal links, images and headings
```

## Online preview (GitHub Pages)

`.github/workflows/pages.yml` publishes a preview after every push. It is skipped until
Pages is turned on: Settings > Pages > Source > **GitHub Actions**. Then start it once from
Actions > Preview site > Run workflow. The preview is public to anyone who has the link.

## Where to edit

| What | File |
|---|---|
| Products: texts, figures, photos | `src/data/products.js` |
| All other texts | `src/data/ui.js` |
| Phone, email, WhatsApp, address, social links | `src/data/site.js` |
| Page addresses | `src/data/routes.js` |
| Photos | `src/assets/img/` (resized automatically at build) |
| Colours and layout | `src/styles/global.css` |

## Quote form

The form sends nothing until a form service is connected. Copy `.env.example` to `.env`
and set `PUBLIC_FORM_ENDPOINT` to an address that accepts a form POST. Until then, visitors
are told that nothing was sent.

## Before launch

- [ ] Connect the quote form and test that requests arrive
- [ ] Email address, and confirmation that the phone number is on WhatsApp (`site.js`)
- [ ] Confirm the full address: the previous site gave it in two different forms
- [ ] Company details on the legal page (`Legal.astro`): name, NIF, STAT, RCS, manager, host
- [ ] Split vanilla: figures, real photo and uses (no data sheet existed)
- [ ] Extraction vanilla: real photo (currently a photo from the Cuts page)
- [ ] Confirm Gourmet moisture (30–35 %; the old text also said 38 %) and Rouge Europe (20–25 %; also 22–26 %)
- [ ] List of spices for sale
- [ ] Logo in vector format (current file is only 251 px wide)
- [ ] Chinese texts reviewed by a native speaker
- [ ] Redirect old addresses: `/en/home/` to `/en/`, `/en/contact-2/` to `/en/contact/`, and the old Chinese addresses to `/zh/...`
- [ ] Set `live: true` in `src/data/site.js` so that search engines can index the site
