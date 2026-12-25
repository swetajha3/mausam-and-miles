# Mausam & Miles

A one-page demo travel website that turns visitors into trip enquiries. *Mausam* means weather or season, and each trip is presented in its best months. The agency is fictional, and the packages and prices are samples.

**Live demo:** https://mausam-and-miles.vercel.app

Built with Next.js (App Router), TypeScript, Tailwind CSS, Zod and Resend.

## Run it locally

You need Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. The page works without any keys, but the form shows an error until Resend is set up.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run build` | Production build with type checking |
| `npm start` | Serve the production build |

## Set up Resend

1. Create an account at [resend.com](https://resend.com).
2. Create an API key under **API Keys**. "Sending access" is enough.
3. Fill in `.env.local`:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Your API key, starting with `re_` |
| `ENQUIRY_TO_EMAIL` | The inbox that receives enquiries |
| `ENQUIRY_FROM_EMAIL` | The sender, such as `"Mausam & Miles <enquiries@yourdomain.com>"` |

4. Restart the dev server and send a test enquiry.

**Testing without a domain:** use `onboarding@resend.dev` as the sender. Resend then delivers only to the email address of your own Resend account, so `ENQUIRY_TO_EMAIL` must be that address.

**For a real client:** add their domain under **Domains** in Resend, create the DNS records it shows, wait for verification, then use an address on that domain in `ENQUIRY_FROM_EMAIL`.

`.env.local` is gitignored. Never commit it or prefix these variables with `NEXT_PUBLIC_`.

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New > Project** and import it. If the repository contains other folders, set **Root Directory** to `mausam-and-miles`. The Next.js defaults need no changes.
3. Under **Environment Variables**, add the three variables above. In Vercel's form, enter the sender without the surrounding quotes.
4. Deploy, then send a test enquiry from the live site and reply to it to check that it goes to the visitor.

After changing a variable, redeploy for it to take effect. If enquiries fail, look for `/api/enquiry` in the project's logs.

## Edit the content

- **Trips:** `src/data/packages.ts` holds every price, itinerary, inclusion and photo. The cards, dialogs, form options and emails all read from it.
- **Agency name and navigation:** `src/data/site.ts`. Also update `ENQUIRY_FROM_EMAIL`, `src/app/icon.svg` and `src/app/opengraph-image.jpg`.
- **Colours:** the `@theme` block in `src/app/globals.css`.

## How enquiries work

- `src/lib/enquiry-schema.ts` holds the validation rules, shared by the form and `POST /api/enquiry`. Dates are compared with today's date in India.
- The success message appears only when Resend returns an email ID. That means Resend accepted the email for sending, not that it has reached the inbox. Check Resend's dashboard for delivery.
- Visitor input is HTML-escaped, and replies go to the visitor's address.
- A hidden honeypot field rejects simple bots.
- Each IP address can make 5 requests in 10 minutes. The count lives in memory, so it is separate for each Vercel instance and resets when one restarts. For a busy site, replace `src/lib/rate-limit.ts` with a shared store such as Upstash Redis, or add a Vercel Firewall rule. If you host somewhere other than Vercel, make sure your proxy overwrites `x-forwarded-for`.

## Photo credits

All photos are from Unsplash under the [Unsplash License](https://unsplash.com/license), which allows free commercial use. They are stored in `src/assets` and optimized by `next/image`.

| File | Subject | Photographer |
| --- | --- | --- |
| `udaipur-hero.jpg` (also cropped for `opengraph-image.jpg`) | City Palace, Udaipur | [Jainam Mehta](https://unsplash.com/photos/AVFjDGbqiqE) |
| `ladakh-stupas.jpg` | Stupas and prayer flags, Ladakh | [Hans-Jurgen Mager](https://unsplash.com/photos/3UyyQuUjUhI) |
| `ladakh-pangong.jpg` | Pangong Tso, Ladakh | [Vamshi Vangapally](https://unsplash.com/photos/QOyZAmnWc_I) |
| `kerala-houseboat.jpg` | Houseboat, Kerala | [Nature Photographer](https://unsplash.com/photos/29ezCWtMtnM) |
| `kerala-tea.jpg` | Tea hills, Munnar | [zablanca_clicks](https://unsplash.com/photos/JSM39nD0i-8) |
| `jodhpur-fort.jpg` | Mehrangarh Fort, Jodhpur | [Giuliano Gabella](https://unsplash.com/photos/UqftQNNoJ-U) |
| `jodhpur-blue.jpg` | Blue houses, Jodhpur | [Abhinav Tripathi](https://unsplash.com/photos/3FeeAbwIO2o) |
| `ghats-monsoon.jpg` | Varandha Ghat, Maharashtra | [Satyan Chawla](https://unsplash.com/photos/PTI5yH3A4l8) |

Fonts: Rozha One and Anek Latin, both under the SIL Open Font License, self-hosted through `next/font`.
