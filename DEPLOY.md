# Going live: step by step

Same setup as 446BonnieBrae.com: **GitHub** stores the code, **Vercel** hosts the site, **Resend** sends the form emails.
Your Wix site stays online the whole time until the very last step, so there's no downtime.

Total time: about 1–2 hours of clicking, plus waiting for DNS (usually under an hour, up to 48 hours).

---

## Step 1 — Put the code on GitHub (10 min)

You already have a GitHub account (`Ebenyi1976`) from the Bonnie Brae site.

1. Go to https://github.com/new
2. Repository name: `green-falcon-staffing` · choose **Private** · don't add a README · click **Create repository**.
3. In PowerShell, run these one at a time:

```powershell
cd "C:\Users\editb\OneDrive\Desktop\Green Falcon Website\green-falcon-site"
```
```powershell
git init -b main
```
```powershell
git add .
```
```powershell
git commit -m "Green Falcon Staffing website"
```
```powershell
git remote add origin https://github.com/Ebenyi1976/green-falcon-staffing.git
```
```powershell
git push -u origin main
```

(Or just ask Claude: "push the Green Falcon site to GitHub" and it will do this with you.)

## Step 2 — Create a Resend account for form emails (10 min)

1. Sign up at https://resend.com (free plan: 3,000 emails/month — plenty).
2. Sign up **with the email address where you want to receive form submissions.**
3. Go to **API Keys → Create API Key**, name it `green-falcon-website`, permission "Sending access". Copy the key (starts with `re_`). You'll only see it once — paste it somewhere safe for Step 4.

Until your domain is verified (Step 6), Resend can only send *to your own Resend account email*, from `onboarding@resend.dev`. That's fine for launch.

## Step 3 — Deploy on Vercel (10 min)

1. Go to https://vercel.com and log in with GitHub (same as Bonnie Brae).
2. **Add New… → Project** → find `green-falcon-staffing` → **Import**.
3. Leave every setting as is. Open **Environment Variables** and add (Step 4).

## Step 4 — Environment variables (the "settings" for email)

In the Vercel import screen (or later: Project → **Settings → Environment Variables**), add:

| Name | Value |
|---|---|
| `RESEND_API_KEY` | the `re_...` key from Step 2 |
| `CONTACT_TO_EMAIL` | the email that receives form submissions (same one you signed up to Resend with) |
| `CONTACT_FROM_EMAIL` | `Green Falcon Website <onboarding@resend.dev>` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.greenfalconstaffing.com` |

Click **Deploy**. In ~1 minute you get a test address like `green-falcon-staffing.vercel.app`.

**Test it now, before touching the domain:** open the vercel.app link on your phone, click through the pages, tap the phone button, and submit each of the 3 forms once. Check that the emails arrive (check spam too). If you change environment variables later, redeploy: Deployments → ⋯ → **Redeploy**.

## Step 5 — Move greenfalconstaffing.com from Wix to Vercel (no downtime)

The idea: the Wix site keeps working until the moment DNS switches over, and both sites look "live" during the switch, so visitors never hit an error.

**5a. Add the domain in Vercel**
1. Vercel → your project → **Settings → Domains**.
2. Add `greenfalconstaffing.com` **and** `www.greenfalconstaffing.com`.
3. When asked, choose to **redirect `greenfalconstaffing.com` → `www.greenfalconstaffing.com`**.
4. Vercel now shows "Invalid Configuration" with the exact records to add. Keep this tab open. Typically:
   - `A` record, name `@`, value `76.76.21.21`
   - `CNAME` record, name `www`, value something like `cname.vercel-dns.com` (**use exactly what Vercel shows you** — it may be a longer, project-specific value)

**5b. Before you change anything: write down your current Wix DNS records**
1. Wix → **Settings → Domains** → next to greenfalconstaffing.com click **⋯ → Manage DNS Records**.
2. Take a screenshot of every record. **Especially the MX records** — those control your email (if you use Gmail/Google Workspace or Outlook with this domain). **Do not delete or change MX or TXT records**, or email will stop working.

**5c. Change two records in Wix**
1. **A record (Host `@`)**: edit it and replace the Wix IP addresses with `76.76.21.21`. If there are two Wix A records, delete the extra one so only Vercel's remains.
2. **CNAME record (Host `www`)**: edit it and replace the Wix value (e.g. `www123.wixdns.net`) with the value Vercel gave you.
3. Save.

If Wix won't let you edit these records (it sometimes locks them while the domain is "connected" to a Wix site), look for **"Disconnect from site"** or **"Point to an external site"** on the domain's menu, or contact Wix support and say: *"I want to keep my domain registered with Wix but point it to an external host using A and CNAME records."*

**5d. Wait and check**
- Go back to Vercel → Domains. Within minutes to a few hours, both domains turn green ("Valid Configuration") and Vercel adds the free SSL certificate (the padlock) automatically.
- Visit https://www.greenfalconstaffing.com on your phone (use mobile data, not Wi-Fi, to avoid cached results). You should see the new site.
- Check that your business email still works (send yourself a test).

**5e. ⚠️ Only now, cancel the Wix plan**
- Wait at least **a few days** after the new site is live and forms are working.
- Cancel the **Wix Premium site plan**, but **do NOT cancel or let the domain registration expire.** The domain is a separate purchase: keep auto-renew ON (or transfer the domain to another registrar like Cloudflare or Namecheap later — optional).
- Before cancelling, save anything from Wix you want to keep (form submissions, contacts, photos).

## Step 6 — Send form emails from your own domain (optional, recommended)

So emails come from `website@greenfalconstaffing.com` instead of `onboarding@resend.dev`, and you can send to any inbox:

1. Resend → **Domains → Add Domain** → `greenfalconstaffing.com`.
2. Resend shows 3–4 DNS records (TXT/MX on a `send` or `resend._domainkey` subdomain). Add them in Wix → Manage DNS Records exactly as shown. They don't affect your normal email.
3. Click **Verify** in Resend (can take up to an hour).
4. In Vercel, change `CONTACT_FROM_EMAIL` to `Green Falcon Website <website@greenfalconstaffing.com>` and redeploy.

## Step 7 — Google Search Console (15 min)

1. Go to https://search.google.com/search-console → **Add property** → choose **Domain** → enter `greenfalconstaffing.com`.
2. Google gives you a TXT record. Add it in Wix → Manage DNS Records → TXT, host `@`. Click **Verify**.
3. In Search Console → **Sitemaps**, submit `https://www.greenfalconstaffing.com/sitemap.xml`.
4. Use **URL Inspection** on the home page and click **Request indexing**.

## Step 8 — Google Business Profile

1. Go to https://business.google.com and open your Green Falcon Staffing profile (or create it — category **"Employment agency"**).
2. Set the **Website** field to `https://www.greenfalconstaffing.com`.
3. Make sure name, address, phone and hours match the website exactly:
   *Green Falcon Staffing · 6816 Pacific Blvd #204, Huntington Park, CA 90255 · (424) 271-0040 · Mon–Fri 9am–5pm.*
4. Add the same photos you use on the site.
5. Ask happy clients and workers for Google reviews — they matter more than anything else for local search.

## Step 9 — Facebook & Instagram

Update the website link in your Facebook page and Instagram bio to the new address, and add both profile links to `lib/site.ts` so the icons show in the footer.

---

### If something goes wrong
- **Site broken after a change?** Vercel → Deployments → pick the last good one → ⋯ → **Promote to Production**. Instant rollback.
- **Forms say "Something went wrong"?** Check the Vercel environment variables (Step 4) and Vercel → Logs for a line starting with `[form]`.
- **Domain still shows Wix?** DNS can take up to 48 hours. Check https://dnschecker.org for `www.greenfalconstaffing.com`.
