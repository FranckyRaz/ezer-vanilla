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

<https://franckyraz.github.io/ezer-vanilla/>

`.github/workflows/pages.yml` updates it after every push. It is public to anyone who has the
link, and hidden from search engines.

## Editing the site

Everything visitors read or see is edited in [Pages CMS](https://app.pagescms.org), with French
labels: products, categories, pages and their sections, contact details, buttons and photos.
Each save is a commit, so the preview updates by itself and earlier versions can be recovered.

The address `/admin/` on the site is a shortcut that opens the editor.

First-time setup, by the owner of this repository:

1. Sign in at <https://app.pagescms.org> with GitHub and install its GitHub App on this
   repository only.
2. Open the project, then **Collaborators**, and invite the editor by email. They do not need a
   GitHub account.

| What | File |
|---|---|
| Products, categories, pages, shared texts, contact details | `content/` |
| Fields shown in the editor | `.pages.yml` |
| Photos | `src/assets/img/` (resized automatically at build) |
| Page sections (one file per kind) | `src/sections/` |
| Colours and layout | `src/styles/global.css` |

- A text left empty in one language falls back to English, then French.
- If an edit makes the build fail, the previous version stays online.
- After changing `.pages.yml` or the shape of a content file, run `npm run check:editor`: the
  editor erases values that have no matching field.
- To add a kind of section: a file in `src/sections/`, its name in `src/components/Page.astro`,
  and a block in `.pages.yml`.

## Quote form

The form sends nothing until a form service is connected: enter an `https://` address that
accepts a form POST in the editor, under **Coordonnées et réglages**. Until then, visitors are
told that nothing was sent.

## Before launch

- [ ] Connect the quote form and test that requests arrive
- [ ] Email address, and confirmation that the phone number is on WhatsApp (in the editor)
- [ ] Confirm the full address: the previous site gave it in two different forms
- [ ] Company details on the legal page (in the editor, page Mentions légales): name, NIF, STAT, RCS, manager, host
- [ ] Split vanilla: figures, real photo and uses (no data sheet existed)
- [ ] Extraction vanilla: real photo (currently a photo from the Cuts page)
- [ ] Confirm Gourmet moisture (30–35 %; the old text also said 38 %) and Rouge Europe (20–25 %; also 22–26 %)
- [ ] Confirm how TK is dried: the old page said both "in the shade" and "alternating sun and shade"
- [ ] Audience measurement: the old site used Google Site Kit, the new one has none. If it is added, update the legal page
- [ ] List of spices for sale
- [ ] Confirm the vanilla calendar (periods come from public crop reports) and the products suggested for each use
- [ ] Add minimum order, lead times and payment terms to the FAQ
- [ ] Logo in vector format (current file is only 251 px wide)
- [ ] Chinese texts reviewed by a native speaker
- [ ] Redirect old addresses: `/en/home/` to `/en/`, `/en/contact-2/` to `/en/contact/`, and the old Chinese addresses to `/zh/...`
- [ ] Turn on **Site ouvert à Google** in the editor so that search engines can index the site
