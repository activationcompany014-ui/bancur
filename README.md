# BANCUR Exchange

Responsive dark crypto exchange demo built with React, Vite, and Tailwind CSS.

This is a simulated trading application. It uses demo balances and browser storage only.

## Run locally

Requirements: Node.js 18 or newer.

```powershell
cd C:\Users\User\Desktop\bancur
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`.

## Production build

```powershell
npm.cmd run build
npm.cmd run preview
```

A successful build creates the deployable `dist` directory.

## Push to GitHub

1. Create a blank repository on GitHub.
2. Do not initialize it with a README, license, or `.gitignore`.
3. In PowerShell, run:

```powershell
cd C:\Users\User\Desktop\bancur
git init
git add .
git commit -m "Initial BANCUR Exchange release"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with the values from GitHub.

If Git asks for authentication, sign in through the browser or use a GitHub account access token in Git Credential Manager.

## Publish on Vercel

1. Open https://vercel.com/new.
2. Sign in and choose **Import Git Repository**.
3. Select the BANCUR GitHub repository.
4. Use these exact settings:
   - Framework Preset: **Vite**
   - Root Directory: **./**
   - Build Command: **npm run build**
   - Output Directory: **dist**
   - Install Command: **npm install**
5. Leave environment variables empty.
6. Click **Deploy**.

Later pushes to the `main` branch automatically create a new deployment.

## Connect a custom domain

After buying `bancurexchange.com`:

1. Open the BANCUR project in Vercel.
2. Open **Settings > Domains**.
3. Enter `bancurexchange.com` and click **Add**.
4. Add `www.bancurexchange.com` too if desired.
5. At the domain registrar, open DNS settings.
6. For the apex domain, add Vercel's recommended A record:
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21`
7. For `www`, add:
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`
8. Return to Vercel and wait for DNS verification.
9. Vercel will provision HTTPS automatically.

Use the exact DNS values shown by Vercel for the project, as registrar interfaces vary.
