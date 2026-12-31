# Kripon Digital

Website for Kripon Digital, a web, app and UI/UX agency working across India, Nepal and Bhutan.

**[Live site](https://www.kripon.in)**

![Kripon Digital homepage](docs/screenshot.jpg)

## Features

- Pages for services, projects, startups and contact, plus a blog
- Contact emails sent through a serverless function in `api/`
- Per-page SEO tags, sitemap and robots file
- Motion that respects the visitor's reduced motion setting
- Long-term asset caching and security headers set in `vercel.json`

## Built with

React 19, Vite, Tailwind CSS 4, GSAP, Framer Motion, OGL, Nodemailer

## Run it locally

```bash
npm install
npm run dev
```

The email function needs `EMAIL_USER` and `EMAIL_PASS`. Set `LEAD_EMAIL` to also send every lead to a second inbox.
