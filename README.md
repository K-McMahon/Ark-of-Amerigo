# Ark of Amerigo — public website

Continuous Canvas2D pixel-art storytelling, GSAP ScrollTrigger with native fallback, inline horizontal historical expedition, and a self-hosted interactive geographic atlas.

`atlas-geography.json` contains projected, simplified Natural Earth 1:50m public-domain land, lakes and river/lake centerline data (https://www.naturalearthdata.com/ and https://github.com/nvkelso/natural-earth-vector). The atlas uses geographic reference data, not the final compressed game world. Settlement positions are approximate and Peaceblossom is represented only by its broad region. No third-party tiles, WebGL or map API key are required.

Alpha and development pages remain separate. Website illustrations are concept studies, not gameplay. Deploy from main/root on GitHub Pages. No build step.

## Player wiki

Edit `wiki/catalog.json` for articles, statuses, cross-links and reference tables. Run `node wiki/build.mjs` to regenerate `wiki.html`; GitHub Pages serves the static document without a server or build step. Replace concept SVG files under `wiki/art/` and `wiki/art/items/` as approved artwork becomes available. Review status and catalog values against the accepted game source; keep hidden lore and private engineering details out of the public wiki. Update the review date when revising content.
