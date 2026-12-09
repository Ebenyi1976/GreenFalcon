# DNS backup — greenfalconstaffing.com

Saved December 2026, before moving the website from Wix to Vercel.
Read from Wix's name servers (ns6/ns7.wixdns.net). These are public records.

- Domain registered at: **Squarespace Domains** (formerly Google Domains). Renews April 17, 2027.
- DNS hosted at: **Wix** (ns6.wixdns.net, ns7.wixdns.net).

## Email (Google Workspace) — must always be kept

| Type | Host | Value | Priority |
|---|---|---|---|
| MX | @ | aspmx.l.google.com | 10 |
| MX | @ | alt1.aspmx.l.google.com | 20 |
| MX | @ | alt2.aspmx.l.google.com | 30 |
| MX | @ | alt3.aspmx.l.google.com | 40 |
| MX | @ | alt4.aspmx.l.google.com | 50 |
| TXT | @ | `v=spf1 include:_spf.google.com ~all` | |

## Email-related records added by Wix (only for Wix email marketing)

| Type | Host | Value |
|---|---|---|
| CNAME | _dmarc | _dmarc.wixemails.com (resolves to `v=DMARC1; p=none; rua=mailto:dmarc_agg@vali.email`) |
| CNAME | sel1._domainkey | sel1._domainkey.greenfalconstaffing.com.s013.ascendbywix.com |

## Old website records (Wix site) — replaced

| Type | Host | Old value | New value (Vercel) |
|---|---|---|---|
| A | @ | 185.230.63.107, 185.230.63.186, 185.230.63.171 | 216.198.79.1 |
| CNAME | www | cdn3.wixdns.net | eaf4dad4c7f74c34.vercel-dns-017.com |

## Dec 8, 2026, 9:16 PM: DNS moved from Wix to Squarespace

Wix's DNS had been stuck since Dec 2023 and would not publish edits, so the
domain's nameservers were switched (in Squarespace → Domains → DNS → Domain
Nameservers) from ns6/ns7.wixdns.net to Squarespace's nsb1–nsb4.squarespacedns.com.

Records now in Squarespace DNS:
- Google Workspace preset: 5 MX records (aspmx.l.google.com priority 1, alt1/alt2 priority 5, alt3/alt4 priority 10)
- A @ → 216.198.79.1 (Vercel)
- CNAME www → eaf4dad4c7f74c34.vercel-dns-017.com (Vercel)
- TXT @ → v=spf1 include:_spf.google.com ~all
- TXT google._domainkey → Google DKIM key (was already saved in Squarespace)
- CNAME _domainconnect → Squarespace (harmless)

Wix no longer controls the domain, so cancelling the Wix plan later will not affect the website or email.
