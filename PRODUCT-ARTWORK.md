# 3D product category artwork

Generated with the built-in image generation tool, using
`public/assets/pharma-journey.png` as a style reference only. The three illustrations
are decorative product-category scenes, not photographs of actual staff or stock.

## Saved assets

Workspace: `/Users/kaamil/Sites/Alhadi/alhadi-pharma`

- `public/assets/product-supplements-3d.png`
- `public/assets/product-pharmaceuticals-3d.png`
- `public/assets/product-chemicals-3d.png`

`app/components/ProductArtwork.vue` adds gentle image movement and separate
category-specific motion: floating capsules, a medical emblem/tablet, and a
molecular motif. Motion pauses outside the viewport, supports the section's
pause/play control, and is disabled for reduced-motion preferences.

## Generation prompts

Each prompt combines this shared opening, its subject below, and the shared ending.

Shared opening:

> Use case: stylized-concept. Asset type: one 3D product category illustration for ALHADI PHARMA's landing page. Input image is STYLE REFERENCE ONLY: match its premium soft clay 3D characters, lighting and palette; do not copy its four-column strip layout. Create ONE landscape scene, 1536x1024, centered and fully framed, with generous 10 percent empty margins around the subject.

Supplements subject:

> A friendly adult female nutrition and supplement specialist in a white lab coat, with dark hair and rounded expressive features, standing waist-up behind a clean low display counter. Beside her are unbranded white dietary supplement bottles, a tall effervescent tablet tube with turquoise cap, a few capsules and a simple powder sachet. She displays one supplement bottle in her anatomically correct right hand; her left hand rests naturally on the counter, clearly one left hand and one right hand. No health claims, no text on packaging.

Pharmaceuticals subject:

> A friendly adult male pharmaceutical sourcing specialist with round glasses and dark hair in a white coat with a subtle turquoise shirt detail, shown waist-up behind a clean low display counter. He holds one unbranded pharmaceutical carton in his anatomically correct left hand; his right hand rests naturally on the counter. Beside him are a clear stylized blister pack of round white tablets, two white medicine cartons with simple turquoise bands, and a small white medicine bottle. Exactly two natural arms and correctly sided hands. No writing or drug names.

Chemicals subject:

> A friendly adult female industrial chemistry specialist with dark hair, round safety goggles and a white laboratory coat, shown waist-up behind a clean display counter. Beside her are a white conical laboratory flask, a clear beaker with a small amount of turquoise liquid, a sealed white industrial sample container with a turquoise band, and a small matte white molecule model. Her hands rest separately and naturally on the counter, exactly one left and one right hand with correct anatomy. Calm professional product sourcing scene, no pouring, no reactions, no flames.

Shared ending:

> Style: mostly grayscale skin, white and charcoal matte clay, delicate tactile texture, turquoise #2cbab1 accents only, very pale mint #edf6f1 seamless studio backdrop and soft shadows. Same friendly sophisticated SaaS illustration family as the reference. Keep heads, hands and products fully within frame; simple clean composition suitable for a website card. No writing, labels, logos, purple accents, watermark, extra fingers or extra limbs.
