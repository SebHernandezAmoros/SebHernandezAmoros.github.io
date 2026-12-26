# Portfolio

Personal website of Sebastián Hernández Amorós, software engineer and full stack
developer. It covers my professional work and a separate section for game
development, in Spanish and English.

**[sebhernandezamoros.github.io](https://sebhernandezamoros.github.io/)**

| Page | Spanish | English |
| --- | --- | --- |
| Software and data | [/es/](https://sebhernandezamoros.github.io/es/) | [/en/](https://sebhernandezamoros.github.io/en/) |
| Game development | [/es/gamedev/](https://sebhernandezamoros.github.io/es/gamedev/) | [/en/gamedev/](https://sebhernandezamoros.github.io/en/gamedev/) |

## Stack

Astro 5, React and Tailwind CSS 4. The site is static and is deployed to GitHub
Pages by [GitHub Actions](.github/workflows/deploy.yml) on every push to `main`.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:4321`. `npm run build` writes the site to `dist/`, and
`npm run preview` serves that build.

## Structure

```text
src/
  components/     reusable Astro and React components
  layouts/        base HTML layout
  pages/es, en/   one folder per language
  styles/         global styles
public/           static files
```

## Documentation

[Astro and GitHub Pages guide](guia-astro-github-pages.md) (Spanish): the setup
notes that used to be this README.
