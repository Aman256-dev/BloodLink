# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## GitHub Pages deploy

Push to `main` → GitHub Actions (`.github/workflows/deploy.yml`) builds a static site and publishes it.
In the repo: **Settings → Pages → Source: GitHub Actions**. Live URL: `https://<username>.github.io/<repo-name>/`.

Local test: `BASE_PATH=/<repo-name>/ npm run build:github` (output in `dist/client`).

## Login & dashboards (demo mode)

- `/login` — Customer (OTP login/register), Partner (ID + password, role auto-detected), Admin.
- `/app` — role-wise dashboard: Customer, Hospital, Blood Bank, Pharmacy, Equipment Seller, Delivery, Admin.
- Admin creates partner IDs/passwords from **Partners & IDs**.
- Demo accounts are listed on the login page (collapsible). Customer OTP is `123456`.
- **Important:** GitHub Pages is static, so data lives only in each visitor's browser (localStorage) and logins are NOT secure.
  For real use, replace `src/lib/db.ts` with a real backend (e.g. Supabase) — UI files stay the same.
