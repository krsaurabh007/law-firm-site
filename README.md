# Dummy Name Legal — Website (placeholder build)

A Next.js + Tailwind CSS website for a Pune-based law firm. Fully static/SEO-optimized,
no backend — contact form submits via Web3Forms (free), WhatsApp via a floating button.

## Before going live — replace placeholder content

Everything editable lives in **`lib/site-config.js`**:
- Firm name, founder name, credentials, bio
- Email, phone, WhatsApp number
- Office address (currently a dummy Pune address)
- `siteUrl` — update once you have your final `.vercel.app` URL
- `web3formsAccessKey` — see below

Practice area and blog content lives in **`lib/data.js`**.

## Wiring up the contact form (free, no backend)

1. Go to https://web3forms.com and sign up free with the real firm email.
2. Copy the Access Key it gives you.
3. Paste it into `web3formsAccessKey` in `lib/site-config.js`.
4. Every form submission will then land in that inbox automatically.

## WhatsApp button

Edit `whatsappNumber` in `lib/site-config.js` (format: country code + number, no
`+` or spaces, e.g. `919876543210`).

## Local development

```bash
npm install
npm run dev
```

## Deploying to Vercel (free, no domain needed)

1. Push this project to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Next.js (auto-detected). Click Deploy.
4. You'll get a free `your-project.vercel.app` URL.
5. Update `siteUrl` in `lib/site-config.js` to that URL and redeploy
   (needed for the sitemap and SEO metadata to be accurate).

## After deploying — SEO checklist

- [ ] Submit the site to Google Search Console (free) and submit `/sitemap.xml`
- [ ] Create a free Google Business Profile for the firm (huge for local "lawyer near me" searches)
- [ ] Replace all placeholder text (address, bio, achievements, phone, email)
- [ ] Double check content against Bar Council of India advertising rules before publishing
