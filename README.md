# Portfolio Migration — Next.js + Tailwind

This repo is an initial migration of the original static `index.html` portfolio into a Next.js + Tailwind CSS project. The visual styling is preserved by migrating the original CSS into `styles/globals.css`. Components are split into `components/*`.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
npm run start
```

Push to GitHub

- Create a new repository on GitHub and add it as the `origin` remote.

```cmd
git init
git add .
git commit -m "Migrate portfolio to Next.js + Tailwind"
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

If you want me to attempt a push from this environment, tell me the remote URL and I will try (may require credentials).
