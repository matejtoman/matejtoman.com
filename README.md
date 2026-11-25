# matejtoman.com

Personal portfolio. Astro, static, one scrolling page plus three case studies.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Where things live

- `src/data/projects.ts` – all content: the 12 projects that open in place, the 3 case studies, the About table, links.
- `src/pages/index.astro` – home: sentence, grid, About panel, project sheet.
- `src/pages/work/[slug].astro` – case studies at `/work/filevine`, `/work/sciforium`, `/work/kegg`.
- `src/scripts/media.ts` – image or video slots, hover playback, Pause / Play.
- `src/styles/site.css` – tokens and styles.
- `public/img`, `public/vid` – media. Any media key can be a video: `dovera-cover.mp4` plays `/vid/dovera-cover.mp4` with `/img/dovera-cover.jpg` as poster. Rules in `public/vid/README.md`.
- `vercel.json` – 301s from the old Squarespace URLs (`/portfolio-mt/...`). A project opens from its hash, e.g. `/#dovera`.

Design source: Figma file `b3jCv8O4efRco0MUUWIQJl`, page v04. Motion spec: `../redesign/motion-v04.md`.
