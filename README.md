# CB Mother Convent School, Ghazipur — Website (Demo)

**🔗 Live demo:** https://cb-mother-convent-school.vercel.app

School website built with **Next.js 16 (App Router)** and **Tailwind CSS v4**.
English by default, Hindi via the language button (`/hi`). Built by [Rahul Chourasia](https://rahulchourasia.in).

## Features
- English + Hindi versions (language switch in the navbar)
- Admission enquiry form with validation that opens WhatsApp with the details pre-filled
- Classes (Nursery–8), facilities, notice board, gallery, admission steps + documents, FAQ, contact
- Mobile-first, fast, no server needed (static export)
- All text in one file: `lib/site.js`

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000 (English) and http://localhost:3000/hi (Hindi).

## Before going live — replace placeholders (all in `lib/site.js`)
- [ ] `whatsapp`, `phoneDisplay`, `phoneLink` — school's real number
- [ ] `address` — landmark and PIN code
- [ ] `timings` — real school and office timings
- [ ] `principal.name` + real message; remove `principal.note`
- [ ] `facilities` — real list; remove `facilitiesNote`
- [ ] `notices` — real notices; remove `noticesNote`
- [ ] `admission.documents` — school's own list
- [ ] Gallery — put photos in `public/gallery/` and show them in `components/Gallery.js`
- [ ] Remove the demo banner in `components/SchoolSite.js`

## Deploy on Vercel
1. Push this folder to a new GitHub repo.
2. vercel.com → Add New → Project → import the repo → Deploy (Vercel detects Next.js automatically).
3. Later: Project → Settings → Domains → add the school's domain.

(`netlify.toml` is only needed if you deploy on Netlify instead.)

## Phase 2 ideas
Notices from a Google Sheet (principal updates them himself), results/report card PDFs, fee payment via UPI QR, staff page, YouTube videos of events.
