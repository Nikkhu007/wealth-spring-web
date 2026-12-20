# WealthSpring Web

The web side of WealthSpring: a Next.js landing site plus signup, login, a dashboard and a five-step KYC wizard.

**Live:** https://wealthspring-web.vercel.app

## Stack

- Next.js 14 (App Router), React 18
- Tailwind CSS 3, `next/font` with Syne and DM Sans
- Client-side state only: the signed-in user and KYC data live in `localStorage` under `ws_user`

## The interesting problem: a KYC flow with no backend

`app/kyc/page.js` runs PAN, Aadhaar, selfie and bank steps through a stepper, with animated "verifying" screens between them. Since there is no server, each step checks the input shape in the browser and merges the collected fields into the stored user object before the done screen. It is a front-end prototype of the flow, not a real verification integration.

## Pages

- `/` marketing landing page
- `/signup` and `/login`
- `/dashboard` balance, income and expenses, goals
- `/kyc` five-step onboarding wizard

## Local setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Screenshots

None committed in this repo yet.

## License

No license file, so all rights reserved.
