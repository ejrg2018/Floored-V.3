# Floored

Ticket tracking app — track prices, compare across platforms, set limit alerts.

---

## 🚀 Deploy to Vercel in 5 minutes

You don't need to install anything or touch a terminal. Just follow these steps.

### Step 1 — Put the code on GitHub

1. Go to [**github.com**](https://github.com) and sign up (free) if you don't have an account.
2. In the top-right, click **+** → **New repository**.
3. Name it `floored`. Leave it **Public**. Click **Create repository**.
4. On the empty repo page, click the small blue link **"uploading an existing file"**.
5. Open the `floored-final` folder on your computer.
6. **Select all the files and folders inside `floored-final`** (the `app` folder, `public` folder, `package.json`, `next.config.js`, `tsconfig.json`, `.gitignore`, `README.md`) — not the `floored-final` folder itself, just its contents.
7. Drag them into the GitHub upload area.
8. Scroll to the bottom and click **Commit changes**.

> If you don't see the `.gitignore` file, that's normal — macOS hides it. Press **⌘+Shift+.** in Finder to show hidden files.

### Step 2 — Deploy on Vercel

1. Go to [**vercel.com/signup**](https://vercel.com/signup).
2. Sign up with your **GitHub** account (the one you just used).
3. After signup, you'll land on the dashboard. Click **Add New...** → **Project**.
4. Your `floored` repo shows up. Click **Import**.
5. Leave every setting at default. Click **Deploy**.
6. Wait ~90 seconds. Vercel gives you a URL like `floored-abc123.vercel.app`.

**That's it.** Your app is live. Send that URL to anyone — it works on iPhone, Android, and desktop.

### Step 3 (optional) — Custom domain

1. Buy `floored.app` or `getfloored.com` from [Namecheap](https://www.namecheap.com) or [Porkbun](https://porkbun.com) (~$10–40/year).
2. In Vercel: your project → **Settings** → **Domains** → **Add**.
3. Paste your domain. Vercel shows DNS records — copy them to your registrar's DNS panel. Live in 5–30 minutes.

---

## 📱 Sharing with friends

- On iPhone: share the URL, have them open in Safari, tap **Share** → **Add to Home Screen**. It'll look like a real app.
- On Android: same thing in Chrome menu → **Add to Home screen**.

Want a feedback button? I'd suggest [Tally](https://tally.so) (free, prettier than Google Forms) — link to it from the Profile tab.

---

## 🛠 What's in this project

```
floored-final/
├── app/
│   ├── layout.tsx       ← page wrapper + metadata
│   ├── page.tsx         ← the Floored app (all UI + mock data here)
│   └── globals.css      ← minimal resets
├── public/
│   └── favicon.svg      ← browser tab icon
├── package.json         ← dependencies (Next.js, React, Recharts, Lucide)
├── next.config.js
├── tsconfig.json
├── .gitignore
└── README.md (this file)
```

**All event data is currently mocked** in `app/page.tsx`. The UI is production-ready; the data pipeline (StubHub/Ticketmaster/SeatGeek APIs, price logging, real alerts) is the next phase.

---

## 🧑‍💻 Editing locally (optional)

If you later want to modify the code:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.
