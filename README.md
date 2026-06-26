# Abhinav Chaitanya Vasam  — Student Portfolio

A personal portfolio site built with **React + Vite**, showcasing projects,
skills, and a contact form. Dark/light theme, smooth scroll-reveal
animations, and a small "admin" area behind a login — all running entirely
in the browser (no backend required).

## Live concepts covered

This project was built to demonstrate the following React concepts in a
real, working app rather than as isolated snippets:

| Concept | Where to find it |
|---|---|
| **Controlled components (`useState`)** | `ContactForm.jsx` — name/email/message inputs, live validation |
| **Uncontrolled components (`useRef`)** | `ContactForm.jsx` (resume file input), `Dashboard.jsx` (admin note textarea) |
| **Form validation** | `src/utils/validation.js` + `ContactForm.jsx` |
| **Container / Presenter (smart/dumb) components** | `ProjectsContainer.jsx` (smart: search/filter logic) + `ProjectCard.jsx` (dumb: pure presentation) |
| **Error boundary + fallback UI** | `ErrorBoundary.jsx`, demoed live on the About page via `BuggyCounter.jsx` |
| **Browser storage (`localStorage` via `useEffect`)** | `useLocalStorage.js` hook — used for theme, bookmarks, contact draft, auth state, admin notes |
| **State management — lifted state** | `ProjectsContext.jsx` (bookmarks & featured flags shared across pages) |
| **State management — Context API (global state)** | `ThemeContext.jsx`, `AuthContext.jsx`, `ProjectsContext.jsx` |
| **State management — derived state** | `ProjectsContext.jsx` (`featuredProjects`, `categories`, `bookmarkedProjects` are computed with `useMemo`, never stored separately) |
| **State management — state colocation** | Search/filter state lives locally in `ProjectsContainer.jsx`, not in global context, since nothing else needs it |
| **SPA Routing — basic** | `App.jsx` routes: `/`, `/about`, `/projects`, `/contact` |
| **SPA Routing — nested/dynamic** | `/projects` (layout + index route) → `/projects/:id` (dynamic detail route) |
| **SPA Routing — protected route** | `/dashboard`, guarded by `ProtectedRoute.jsx` + `AuthContext.jsx`, redirects to `/login` |
| **Unit tests** | `src/tests/validation.test.js`, `src/tests/ProjectCard.test.jsx` |
| **Integration test** | `src/tests/ContactForm.test.jsx` (full form fill → validate → submit flow) |
| **Deployment config** | `netlify.toml` and `vercel.json` included and ready to go |

## Project structure

```
student-portfolio/
├── index.html
├── netlify.toml          # Netlify SPA redirect config
├── vercel.json            # Vercel SPA rewrite config
├── package.json
├── vite.config.js         # also configures Vitest
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx            # entry point, wraps app in providers
    ├── App.jsx             # routes
    ├── index.css           # all styles, theme tokens, animations
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ProjectCard.jsx        # presenter
    │   ├── ProjectsContainer.jsx  # container
    │   ├── ContactForm.jsx
    │   ├── SkillBar.jsx
    │   ├── ErrorBoundary.jsx
    │   ├── BuggyCounter.jsx
    │   └── ProtectedRoute.jsx
    ├── context/
    │   ├── ThemeContext.jsx
    │   ├── ProjectsContext.jsx
    │   └── AuthContext.jsx
    ├── hooks/
    │   └── useLocalStorage.js
    ├── data/
    │   └── projects.js     # all project/skill/timeline content
    ├── utils/
    │   └── validation.js
    ├── pages/
    │   ├── Home.jsx
    │   ├── About.jsx
    │   ├── ProjectsLayout.jsx
    │   ├── ProjectsIndex.jsx
    │   ├── ProjectDetail.jsx
    │   ├── Contact.jsx
    │   ├── Login.jsx
    │   ├── Dashboard.jsx
    │   └── NotFound.jsx
    └── tests/
        ├── setup.js
        ├── validation.test.js
        ├── ProjectCard.test.jsx
        └── ContactForm.test.jsx
```

## Getting started

```bash
npm install
npm run dev        # start dev server (http://localhost:5173)
npm run build       # production build → dist/
npm run preview     # preview the production build
npm run test        # run all unit + integration tests once
npm run test:watch  # run tests in watch mode
```

## Personalizing it

1. **Your info** — edit `src/data/projects.js`: update `projects`, `skills`,
   and `timeline` with your own work.
2. **Your name** — replace "Abhinav chaitanya Vasam" in `index.html`, `Navbar.jsx`,
   `Footer.jsx`, `Home.jsx`, and `About.jsx`.
3. **Colors / fonts** — all theme colors are CSS variables at the top of
   `src/index.css` under `:root` and `[data-theme='light']`.
4. **Contact links** — update the social links in `Contact.jsx`.
5. **Admin login** — the demo username/password (`admin` / `portfolio123`)
   live in `src/context/AuthContext.jsx`. Change them, or replace the whole
   auth flow with a real backend if you want it to be more than a demo.

## Deploying

### GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Netlify
1. Push the repo to GitHub.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build command: `npm run build`, Publish directory: `dist` (already set in
   `netlify.toml`, so Netlify should pick this up automatically).

### Vercel
1. Push the repo to GitHub.
2. In Vercel: **Add New → Project** → import the repo.
3. Framework preset: **Vite** (auto-detected). The included `vercel.json`
   handles SPA routing rewrites so `/projects/venuefast` etc. work on
   refresh.

## Notes

- This is a fully client-side app — the contact form and login are demos
  and don't talk to a real server. Swap in your own API endpoints if you
  want real functionality.
- Animations respect `prefers-reduced-motion`.
- Built with Vite + React 18 + React Router 6.
