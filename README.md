# DesignsWorkLife

High-fidelity front-end clone of the [DesignRush](https://www.designrush.com/) B2B agency directory / marketplace / awards / news product surface.

## Stack

- Vite + React + TypeScript
- React Router
- Static demo data (no backend)

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Preview

GitHub Pages: `https://pwusojh610430-cmyk.github.io/designsworklife/`

## Pages

- `/` Home
- `/agency` Directory + category listings
- `/agency/profile/:slug` Agency profile
- `/best-designs` Awards gallery
- `/best-designs/how-it-works` Judging rules
- `/news` + article detail
- `/marketplace/project-brief` Brand brief form
- `/marketplace/membership` Agency pricing
- `/benefits` `/about-us` `/methodology` `/contact-us` `/account/login`

## Submission delivery

Set public GitHub Actions repository variables VITE_FORM_ENDPOINT (contact, project, agency, judge, design) and VITE_NEWSLETTER_ENDPOINT (newsletter) to trusted HTTPS endpoints and rebuild. Never put credentials in Vite variables. Without configuration, forms open a prefilled email to admin@designsworklife.com for the visitor to review and send. Long messages use a manual copy fallback.

Endpoints must allow JSON POST from the Pages origin, validate kind and fields server-side, limit abuse and return HTTP 2xx with {"ok":true} only after accepting the request. Example request: {"kind":"newsletter","fields":{"email":"reader@example.org"}}. Redirects, timeouts and missing acknowledgment leave the form available for retry. Handle duplicate requests on the server, including retries after a timeout.
