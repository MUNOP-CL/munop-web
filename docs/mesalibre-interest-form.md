# MesaLibre interest form: production setup (Vercel)

The pilot form on `/products/mesalibre#pilot` posts to
`app/api/mesalibre-interest/route.ts`, which sends a plain-text email:

- **From:** `MesaLibre <contacto@munop.cl>` (`MAIL_FROM`)
- **To:** `contacto@munop.cl` (`MAIL_TO`)

`contacto@munop.cl` is an **alias** of Franco's mailbox (`franco@munop.cl`).
It receives mail, but it can't log in, and with SMTP it can only be used as
From once the mailbox is allowed to "send as" it (see B2).
- **Reply-To:** the restaurant's email, so you can just hit Reply
- **Subject:** `MesaLibre - Interés en piloto: <restaurante>`

There are two ways to send it. The route picks one from the environment
variables, so switching needs no code change:

| Priority | Variables set | Sends with |
|---|---|---|
| 1 | `SMTP_HOST` (+ `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) | **Option B:** SMTP with munop.cl's own mail |
| 2 | `RESEND_API_KEY` | **Option A:** Resend |
| 3 | none, local `pnpm dev` | Nothing is sent; the email is printed in the terminal and the form shows success |
| 3 | none, production | HTTP 503; the form shows an error with contacto@munop.cl as a fallback |

If sending fails (bad password, provider down), the route returns 502 and the
form shows the same email fallback. Details go to the Vercel logs.

Spam protection: a hidden honeypot field (`website`), a minimum fill time of
3 s, and length limits on every field. Bots get a fake "ok" and no email is
sent.

---

## Option A: Resend

Needs DNS changes, but then any `@munop.cl` address (including
`contacto@`) works as From, with no mailbox or alias settings.

### A1. Resend account and domain

1. Create an account at https://resend.com (the free tier allows 3,000
   emails a month and 100 a day).
2. **Domains → Add Domain → `munop.cl`.** Pick a region (e.g. `us-east-1`).
3. Resend shows DNS records to add. They are usually:
   - `TXT resend._domainkey` (DKIM)
   - `MX send` → `feedback-smtp.<region>.amazonses.com` (priority 10)
   - `TXT send` → `v=spf1 include:amazonses.com ~all` (SPF)

   They live on the `send.munop.cl` subdomain, so they **don't touch the root
   MX or SPF** that deliver `contacto@munop.cl`.
4. Optional but recommended: add a DMARC record if there isn't one yet:
   `TXT _dmarc` → `v=DMARC1; p=none;`
5. Add the records at munop.cl's DNS provider and click **Verify** in Resend.
   Wait until the domain shows **Verified** (minutes to a few hours).

### A2. API key

1. Resend → **API Keys → Create API Key**.
   - Name: `munop-web-vercel`
   - Permission: **Sending access**, domain: `munop.cl`
2. Copy the key (`re_…`). It's shown only once.

### A3. Vercel environment variables

Vercel → project **munop-web** → **Settings → Environment Variables**
(Production and Preview; tick **Sensitive** for the key):

| Name | Value |
|---|---|
| `RESEND_API_KEY` | `re_…` |
| `MAIL_FROM` *(optional, default shown)* | `MesaLibre <contacto@munop.cl>` |
| `MAIL_TO` *(optional, default shown)* | `contacto@munop.cl` |

Make sure **`SMTP_HOST` is not set**, because SMTP takes priority. Then
**Redeploy** (see [Apply and redeploy](#apply-and-redeploy)).

---

## Option B: SMTP with munop.cl's own mail

No DNS changes and no new account. It uses the mailbox you already have.
Vercel blocks port 25, so use **465 (TLS)** or **587 (STARTTLS)**.

### B1. Find out who hosts munop.cl mail

```bash
dig +short MX munop.cl
```

| MX contains | Provider | `SMTP_HOST` | `SMTP_PORT` |
|---|---|---|---|
| `google.com` | Google Workspace | `smtp.gmail.com` | `465` |
| `outlook.com` | Microsoft 365 | `smtp.office365.com` | `587` |
| `zoho` | Zoho Mail | `smtp.zoho.com` | `465` |
| your hosting (cPanel, etc.) | hosting mail | `mail.munop.cl` (check with the host) | `465` |

### B2. Prepare the sending account

- **Login account (`SMTP_USER`)**: a real mailbox, e.g. `franco@munop.cl`.
  `contacto@` is only an alias and can't log in.
- **Password (`SMTP_PASS`)**:
  - **Google Workspace:** turn on 2-Step Verification on that account, then
    create an **App password** (Google Account → Security → App passwords).
    Never use the normal password. If App passwords are missing, a Workspace
    admin must allow them (Admin console → Security → Less secure apps / 2SV).
  - **Microsoft 365:** an admin must enable **Authenticated SMTP** for that
    mailbox (Admin center → Users → the user → Mail → Manage email apps).
    Microsoft is phasing this out; on M365 prefer Option A.
  - **Zoho or cPanel:** the mailbox password, or an app-specific password if
    2FA is on.
- **From address**: the default is `MesaLibre <contacto@munop.cl>`. Providers
  only send as the logged-in mailbox or an alias it's **allowed to send as**,
  so allow franco@ to send as contacto@ once:

  | Provider | Allow franco@ to send as contacto@ |
  |---|---|
  | Google Workspace | Gmail (signed in as franco@) → ⚙ Settings → See all settings → **Accounts** → *Send mail as* → **Add another email address** → `contacto@munop.cl`, tick **Treat as an alias**. For a Workspace alias of the same account no verification email is needed. |
  | Microsoft 365 | A mailbox can usually send as its own aliases. If you get 553, an admin enables *send from aliases* (Exchange admin center → Settings → Mail flow). |
  | Zoho Mail | Settings → Mail → **Send Mail As** → add `contacto@munop.cl` |
  | cPanel / hosting | Usually allowed for forwarders on the same domain; just test it |

  If you can't enable it, set `MAIL_FROM="MesaLibre <franco@munop.cl>"`.
  The email still arrives at contacto@ and replies still go to the restaurant.
- SPF and DKIM for munop.cl are normally already set up by the mail
  provider, so no DNS changes are needed.

### B3. Vercel environment variables

Vercel → project **munop-web** → **Settings → Environment Variables**
(Production and Preview; tick **Sensitive** for `SMTP_PASS`):

| Name | Example |
|---|---|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `franco@munop.cl` |
| `SMTP_PASS` | app password |
| `MAIL_FROM` *(optional, default shown)* | `MesaLibre <contacto@munop.cl>` |
| `MAIL_TO` *(optional, default shown)* | `contacto@munop.cl` |

With the CLI (it asks for each value):

```bash
vercel env add SMTP_HOST production
vercel env add SMTP_PORT production
vercel env add SMTP_USER production
vercel env add SMTP_PASS production --sensitive
# MAIL_FROM / MAIL_TO only if you need something other than contacto@
# repeat with "preview" for preview deployments
```

`RESEND_API_KEY` can stay set as a backup choice, but SMTP is used while
`SMTP_HOST` exists. Then **Redeploy**.

---

## Apply and redeploy

Environment variables only apply to **new deployments**:
Vercel → Deployments → latest Production → **⋯ → Redeploy**
(or push a commit).

Tip: for Preview you can set `MAIL_TO` to a personal address so test
submissions don't land in contacto@.

## Test (both options)

1. Open `https://munop.cl/products/mesalibre#pilot`, fill in the form (wait
   more than 3 seconds) and send it. It should show **¡GRACIAS!**
2. Check that the email arrives at contacto@munop.cl, and also check spam the
   first time. With SMTP the email goes **from contacto@ to contacto@**, which
   is franco's own mailbox. Some providers (Gmail in particular) treat
   messages "from yourself" differently: check that it shows in the
   **Inbox**, not only in Sent. If it doesn't, keep the From and set
   `MAIL_TO=franco@munop.cl`.
3. Reply to it, and check that the reply goes to the address entered in the
   form.
4. If the form shows the error message, open Vercel → project → **Logs** and
   filter by `mesalibre-interest`:

| Log message | Cause | Fix |
|---|---|---|
| `no mail transport configured` | No variables, or no redeploy | Set the variables and redeploy |
| `Invalid login` / `535` | Wrong user or password | Use an app password (Google) or enable SMTP AUTH (M365) |
| `553` / "not allowed to send as" | `SMTP_USER` isn't allowed to send as contacto@ (or `MAIL_FROM`) | Enable "send as" (B2), or set `MAIL_FROM="MesaLibre <franco@munop.cl>"` |
| Email only in Sent, not in Inbox | Gmail treats "from yourself" messages differently | Set `MAIL_TO=franco@munop.cl` |
| `ETIMEDOUT` / `ECONNREFUSED` | Wrong host or port | Use 465 or 587, never 25 |
| `Resend 403` | Domain not verified or wrong key scope | Finish step A1 and check the key |

For Resend you can also check Resend → **Emails** for the delivery status.

## Local testing with real sending

```bash
cp .env.example .env.local   # .env.local is gitignored
# fill in the SMTP_* values (or RESEND_API_KEY)
pnpm dev                     # restart dev after changing .env.local
```

## Notes

- Limits: Gmail allows about 2,000 messages a day and Resend's free tier
  100 a day. Both are far more than this form needs.
- No confirmation email is sent to the restaurant (decided 2026-12-12); Franco
  replies personally during the pilot.
- The default sender is `contacto@munop.cl` (decided 2026-12-12; there is no
  `mesalibre@` alias). If a `mesalibre@` alias is created later, set
  `MAIL_FROM="MesaLibre <mesalibre@munop.cl>"` and redeploy.
- The pilot offer text (2–16 January 2027, 50% off) is in
  `app/products/mesalibre/page.tsx` (`PILOT_OFFER`). Update it after the
  launch.
- Before collecting more data (or before store listings), add a privacy page
  and link it from the form note.
