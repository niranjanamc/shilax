# SHILAX — Commercial HVAC & Electrical Engineering (`shilax.in`)

Static Next.js 16 (App Router) website for **SHILAX Precision Engineering & HVAC Services**, Bengaluru, India.

## Stack & Deployment
- **Framework:** Next.js 16 (`output: "export"`, `trailingSlash: true`)
- **Hosting:** GitHub Pages (`https://shilax.in/`) via `.github/workflows/deploy.yml`

## Local Development
```bash
npm install
npm run dev
```

## Production Static Build
```bash
npm run build
```
Generates static HTML/CSS/JS output in `./out/`.

## Optional Environment Variables
- `NEXT_PUBLIC_GEMINI_API_KEY`: HTTP-referrer-restricted Gemini API key for Aria AI Advisor
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`: Contact & lead email delivery
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: Override WhatsApp target number
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`)
- `NEXT_PUBLIC_GSC_VERIFICATION`: Google Search Console verification token
