# Green Falcon Staffing — Website

Website for Green Falcon Staffing LLC (English).
Built with Next.js, TypeScript and Tailwind CSS. Hosted on Vercel.


Other guides in this folder:
- **[TODO.md](TODO.md)** — everything you still need to fill in or confirm
- **[DEPLOY.md](DEPLOY.md)** — GitHub, Vercel, email setup, and moving the domain from Wix

---

## Where things are

| What you want to change | File |
|---|---|
| Any text on the site | `content/text.json` |
| Phone, email, address, social links, WhatsApp, service cities | `lib/site.ts` |
| Job postings | `content/jobs.json` |
| Tips articles | `content/tips.json` |
| Privacy Policy text | `content/privacy.json` |
| Terms of Use text | `content/terms.json` |
| Logo | `public/logo.png` (and `public/logo-white.png` for the green footer) |
| Photos | `public/images/` |
| Brand colors | top of `app/globals.css` |

---

## How to edit text

1. Open `content/text.json` in any text editor (VS Code, Notepad).
2. Find the sentence you want to change and edit only the words **between the quotes** on the right side.
   ```json
   "heroTitle": "Local workers. Real people. Ready when you need them.",
   ```
3. Don't delete quotes, commas or brackets. If you need a quote mark inside the text, write `\"`.
4. Save, then redeploy (see below).

Tip: open the site locally first (`npm run dev`) to check your change before publishing.

---

## How to add or remove job postings

Open `content/jobs.json`. Each job looks like this:

```json
{
  "id": "warehouse-picker-vernon",
  "active": true,
  "title": "Warehouse Picker / Packer",
  "city": "Vernon",
  "pay": "$18.00 / hour",
  "shift": "Mon–Fri, 7am–3:30pm",
  "description": "Pick and pack orders..."
}
```

- **Add a job:** copy a whole job block (from `{` to `}`), paste it after the last one, put a comma between the two blocks, and change the text. Give it a new `id` (any short unique name, no spaces).
- **Hide a job:** change `"active": true` to `"active": false`.
- **Remove a job:** delete its whole block (and the comma before it).
- If no jobs are active, the page shows: *"No current postings — apply anyway and we'll contact you when something fits."*

The file ships with one example job set to `"active": false`, so you can copy it.

---

## How to add or edit a tip

Tips live in `content/tips.json` and show at **/tips** (in the top menu).

- **Edit a tip:** change the words between the quotes.
- **Add a tip:** copy a whole article block (from `{` to `}`) inside `"articles"`, paste it after the last one with a comma between, then change:
  - `slug`: the web address, short and lowercase with dashes (e.g. `forklift-safety-basics` → greenfalconstaffing.com/tips/forklift-safety-basics)
  - `audience`: `"seekers"` or `"employers"`
  - `date`: today's date as `YYYY-MM-DD`
  - `title`, `description` (shows in Google), `summary` (shows on the card), and the `sections`
- New tips are added to the sitemap and Google data automatically.

**Why tips help:** Google and AI assistants (ChatGPT, Gemini, Perplexity) find businesses through useful pages that answer real questions. A new tip every month or two — about questions people actually ask you on the phone — is one of the best things you can do for search.

## How to swap the photos

Every gray dashed box that says **PHOTO PLACEHOLDER** shows what photo belongs there.

1. Put your photo in `public/images/` (for example `public/images/hero-warehouse.jpg`). JPG, 1600px wide or so, is plenty.
2. Open the page file (for example `app/page.tsx` for the home page) and find the `<PhotoPlaceholder ... />` line.
3. Replace it with:
   ```tsx
   <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
     <Image src="/images/hero-warehouse.jpg" alt="Workers in safety vests at a local warehouse" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
   </div>
   ```
   and add `import Image from "next/image";` at the top of the file if it isn't there.

Or just send the photos to Claude and ask it to place them — that's the easiest way.

Photos in use: `home-hero.jpg`, `employers.jpg`, `find-work.jpg`, `about.jpg`. The owner note section on About is removed for now; ask Claude to add it back with a photo.

## How to swap the logo

Your current logo (from your files) is already in place: `public/logo.png` (black, for white backgrounds) and `public/logo-white.png` (white, for the green footer). To change it, replace those two files with new ones using **the same file names**. A wide, horizontal logo with a transparent background works best.

The small browser-tab icon is `app/icon.png` (and `app/apple-icon.png` for iPhones).

---

## How to run it on your computer

You need [Node.js](https://nodejs.org) (LTS version) installed once.

```powershell
cd "C:\Users\editb\OneDrive\Desktop\Green Falcon Website\green-falcon-site"
npm install
npm run dev
```

Open http://localhost:3000 (or the port it shows). Forms work locally even without email set up — submissions are printed in the terminal instead of emailed.

## How to redeploy (publish changes)

Once the site is connected to GitHub and Vercel (see DEPLOY.md), publishing is automatic:

```powershell
git add .
git commit -m "Update job postings"
git push
```

Vercel sees the push and rebuilds the live site in about a minute. If something breaks, Vercel keeps the previous version live, and you can roll back from the Vercel dashboard (Deployments → ⋯ → Promote to Production).

You can also edit a file directly on github.com (click the file → pencil icon → "Commit changes"). Vercel redeploys the same way.

---

## Technical notes

- Next.js 16 (App Router), TypeScript, Tailwind CSS v4.
- Forms: `app/actions.ts` (server actions) → email via [Resend](https://resend.com). Spam protection: hidden honeypot field + a minimum fill time.
- Resume uploads: PDF/DOC/DOCX, **max 4 MB** (Vercel limits a whole form upload to 4.5 MB, so 5 MB files would fail).
- SEO: per-page titles/descriptions, `EmploymentAgency` + `FAQPage` structured data, `/sitemap.xml`, `/robots.txt`, auto-generated link-preview image.
