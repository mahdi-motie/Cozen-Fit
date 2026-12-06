# Responsive fixes

- Nav.css: mobile bottom bar uses the desktop palette; removed `body { display: none }` under 340px.
- PlaySide: fluid sizes/padding for <= 888px; removed the inherited 100px gap on tablets/phones.
- LastRelease / LastRelease2: same Swiper config (1 slide on phones, 2/3/4/5 on larger screens); <= 390px styles.
- MainSlider, ClotheCtg, Footer: <= 390px styles; footer clears the fixed bottom bar.
- settings.css: no sideways scrolling, images never wider than their container.
- App.jsx: router basename taken from Vite's base; removed a broken `framer-motion/client` import.
- .github/workflows/deploy.yml: GitHub Pages deploy (Settings -> Pages -> Source: GitHub Actions).
- Screens wider than 1920px: slider, PlaySide, LastRelease and footer content is capped and centred; the banner scales with the screen.
