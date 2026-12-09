# Things to fill in or confirm before launch

Check each box as you go. Search the code for `TODO: confirm` or `[PLACEHOLDER]` to find each spot.

## [PLACEHOLDER] — information I need from you

| # | Item | Where to put it |
|---|---|---|
| ~~1~~ | ✅ **Public email address** — done: info@greenfalconstaffing.com (shows in footer, Contact page, Privacy Policy) | `lib/site.ts` → `email`, and the two `[PLACEHOLDER]`s in `content/privacy.json` |
| 2 | **Facebook link** | `lib/site.ts` → `facebook` |
| 3 | **Instagram link** | `lib/site.ts` → `instagram` |
| 4 | **WhatsApp number** (button appears on Contact page once set) | `lib/site.ts` → `whatsapp` (digits only, e.g. `14242710040`) |
| 5 | *(Optional, later)* **Owner note** — section removed for now; send text + photo to add it back | `content/text.json` → `about.ownerNote` |
| 6 | *(Optional, later)* **Owner name and title** — only needed if the owner section comes back | `content/text.json` → `about.ownerName` |
| 7 | **Photos** — Home, Employers, Find Work and About are done; Industries photos removed. Owner section on About removed for now (no placeholders left) | `public/images/` — see README "How to swap the photos" |
| ~~8~~ | ✅ **Data retention period** — done: applications kept up to 2 years | `content/privacy.json` |
| 9 | **Google Search Console verification code** (optional, see DEPLOY.md step 7) | `app/layout.tsx` → `verification` |
| ~~10~~ | ✅ **Email to receive form submissions** — done (Vercel `CONTACT_TO_EMAIL`) |

## TODO: confirm — please check these are true for your business

Things I added because they help, but didn't publish as promises until you confirm.

**Employers page** (`content/text.json` → `employers`)
- [x] **Direct Hire** — confirmed: not offered (not shown on the site).
- [x] **Recruiting** — "We find local people who want to work."
- [x] **Screening** — "We interview and check that each worker fits the job." (Note: I did **not** mention background checks or drug testing.)
- [x] **Payroll** — "We pay the workers, so you don't have to add them to your payroll."
- [x] **Replacements** — "If a worker can't make it, we work to send a replacement."
- [x] **Temporary** — "Pay only for the hours worked."

**FAQ** (`content/text.json` → `faq`)
- [x] "How fast can you send workers?" — keep as is. — answer is deliberately vague ("depends… we'll tell you honestly"). Want to say something more specific, like "often the same week"?
- [x] "Who pays the workers?" — says workers are on your payroll and the client gets **one invoice** for hours worked.
- [x] "What if a worker isn't a good fit?" — says you'll work to send someone else.
- [x] "Can I hire a temp worker permanently?" — keep as is, no fee mentioned. — says yes (temp-to-hire). Any conversion fee you want to mention?
- [x] "How do I get paid?" — now says workers are paid weekly. — says you pay workers directly and explain the schedule at start.

**Home page**
- [x] How-it-works step 3 says "we take care of payroll and the paperwork."

**Industries**
- [x] **Security Staffing Support** — confirmed: non-guard roles below are right. — In California, supplying licensed **security guards** requires a BSIS Private Patrol Operator (PPO) license. I wrote this card to describe **non-guard support roles only** (front desk/lobby attendants, event check-in, parking attendants, access point attendants). Please confirm these roles are right, or tell me what you actually provide.
- [x] Typical roles — confirmed; forklift operators removed (not offered).

**Claims I left out on purpose** (add them only if true)
- "Workers' comp covered" / "fully insured"
- "Background checks available" / "drug testing"
- "Same-day" or "same-week placement"
- Reviews or star ratings

## Legal pages
- [ ] Review the **Privacy Policy** draft (`content/privacy.json`). It covers California (CCPA/CPRA) basics. Note: the full CCPA legally applies only to larger businesses (roughly $25M+ in annual revenue, or that handle data on 100,000+ people), but following it is good practice and builds trust.
- [ ] Review the **Terms of Use** draft (`content/terms.json`).
- [ ] When approved, remove the yellow "DRAFT" banner: delete the `<p>` with `draftNotice` in `components/LegalPage.tsx`.
- [ ] Consider having an employment attorney glance at both.
