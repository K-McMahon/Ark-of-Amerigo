# Ark of Amerigo — public website

The homepage is a continuous pixel-art journey through the public history of Amerigo. Its persistent Canvas2D renderer uses original procedural scene and character illustrations, GSAP ScrollTrigger (with a native animation fallback), and MapLibre GL JS with OpenFreeMap geographic reference data. The atlas is not the final compressed world map. All locations are approximate; Peaceblossom is represented only by a broad region.

The alpha and development pages remain separate. Illustrations are concept studies, not gameplay. The main game source, private documentation and story spoilers are excluded.

Deploy from `main` / root on GitHub Pages. No build step or API key is required. GSAP and MapLibre are pinned CDN dependencies; OpenFreeMap and its data providers are credited in the atlas. If the map network or WebGL is unavailable, the settlement index remains available.
