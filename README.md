# Portfolio

Personal site built with [Astro](https://astro.build), in English (`/`) and Italian (`/it/`).

```
npm install
npm run dev      # http://localhost:4321
npm run check    # types
npm run build    # static site in dist/
```

- `src/content/projects/{en,it}/`: one Markdown file per project and language, with the same file name in both
- `src/i18n.ts`: interface text and shared helpers
- `src/components/`: the pages, shared by both languages
