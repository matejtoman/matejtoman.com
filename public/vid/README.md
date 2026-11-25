# Videos

Any image slot in the prototype can hold a video instead. Put the file here and
write the key with `.mp4` in the data:

- Grid tile and project sheet: `site.js`, the `img` list of a project, e.g. `img:['dovera-cover.mp4', ...]`
- Sentence hover preview: `index.html`, `data-media="fv-cover.mp4"` on the case link
- Case study hero and gallery: `case.html`, `hero:'sf-cover.mp4'`, `gal:[...]`

Rules
- Poster is required: `img/<same-name>.jpg` (first frame or the best still).
- Silent, loop seamlessly, 4 to 10 s, H.264 MP4, 1600 px wide, under 3 MB.
- No text that must be read in motion.
