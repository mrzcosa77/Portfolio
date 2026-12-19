# Marcus portfolio

A responsive, black-and-crimson portfolio built with React, Vite, Tailwind CSS, and Lucide React.

## Run locally

```sh
npm install
npm run dev
```

The project scripts also include `npm run lint` and `npm run build`.

## Update the portfolio content

- Edit projects and project categories in `src/data/projects.js`.
- Edit skill groups in `src/data/skills.js`.
- Replace the explicitly marked sample copy, links, contact email, and career placeholders in the section components with Marcus's real details.
- Replace the preview illustrations in the project cards with screenshots and add real repository and demo links when available.

The contact form is a visual preview only. It does not submit or store messages; connect a backend before enabling submissions.

## Source layout

```text
src/
├── components/
│   ├── about/
│   ├── common/
│   ├── contact/
│   ├── experience/
│   ├── home/
│   ├── layout/
│   ├── projects/
│   └── skills/
├── data/
├── App.jsx
├── App.css
└── index.css
```
