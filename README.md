# The Financially Literate Scientist

A self-paced educational website for biomedical graduate students and early-career researchers.

## Features
- Six short lessons with practical cases and knowledge checks
- Six interactive tools: cost of waiting, stipend planner, emergency reserve calculator, investment evaluator, financial SOP, and compensation comparison
- Device-local progress and SOP checkmarks; personal financial inputs are not stored
- Printable PDF-ready reports for all six exercises, six module study sheets, the learning record and free resource guide; accessible, responsive layouts
- Independent, free learning resources
- Currency units USD, INR, EUR, GBP (no foreign exchange conversion)

## Run locally

Open `index.html` in a browser, or serve this folder with:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. No build, dependencies or sign-in are required.

## Publish with GitHub Pages

1. Create a public GitHub repository named `financially-literate-scientist` (or your preferred repository name).
2. Upload **the contents** of this folder, including `index.html`, `styles.css`, `app.js`, `assets/`, and `.nojekyll`, to the repository root on the `main` branch.
3. Go to the repository's Settings → Pages → Build and deployment. Select **Deploy from a branch**, then `main` and **/ (root)**, and save.
4. Use the GitHub Pages URL displayed under Settings → Pages after deployment completes.

See https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Print or save as PDF

Use **Print / save PDF** in any exercise to generate a report containing current inputs, calculated results, and applicable checked items. Each module offers a **Print module study sheet** with concepts, scenario and knowledge check. The homepage offers **Print learning record** and the resource page offers **Print resource guide**. Choose Save as PDF in the browser’s print dialog (or choose a printer). Reports hide navigation and controls and include space for handwritten notes where appropriate. For clean output, disable browser headers and footers if desired.

## Education and privacy
The app is educational and assumes no specific student financial circumstances. Numerical inputs are examples; investment growth is hypothetical, ignores taxes/fees/inflation, and is not guaranteed. The app performs calculations locally in your browser and has no backend, analytics, or external libraries. Only progress and SOP checkmarks are saved to browser localStorage. Clear progress via the footer, or clear site data to remove browser storage. If you follow a resource link, you leave this site.

Illustrations are original AI-generated editorial artwork developed for the accompanying presentation. They depict fictional scientists rather than actual people.

## Logic tests

Run `node tests/logic-smoke.cjs` from the repository folder. Tests check the calculations, exercise outputs and module-completion logic using a simple DOM shim. A full visual browser test is also recommended after deployment.
