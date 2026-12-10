# Relique SMP website

    assets/       backgrounds, logo, icons, social image, textures, extracted images
    concepts/     design references (logo, palette, clouds, landscape, ArtemisMC, cards)
    text/         text content and notes
    fonts/        BlockBlueprint (headings), RetroGaming (data/labels), Minecraft fonts
    components/   header, sidebar and one HTML file per page (components/pages/)
    styles/       theme.css = current design (palette tokens, edit this) ; legacy.css = original rules
    scripts/      data/ = content files (cards, weapons...), legacy/ = original site logic
    api/, tools/  Vercel serverless endpoints and the texture build tool

Edit `components/` or `index.src.html`, then run `python tools/build.py` to regenerate `index.html`.
Paths are root-absolute (/assets/...), so serve from the site root (Vercel, or `python -m http.server`).
