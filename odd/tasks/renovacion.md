# Renovación natalialeal-dev.com (natleal.click)
Port the approved design `C:\proyectos\ev\design\portfolio-backend\04-cv-portada.html` to a Vite + React + TS site.
Branch `feat/renovacion`; push, merge and deploy stay with Natalia.

## Specs
- S1: Build the approved design 04 ("esta perfecto, ya puedes construir"): header with brand, nav, theme toggle; hero (role line, cover-letter copy, "Descargar CV" + "Contactar", quick-facts card without heading); "Encontrame en" social cards; "Cómo trabajo" with the "Cómo hice esta página" hosting diagram and its 3 step cards; Stack; footer. Purple accent `#BF0AB7` (from natleal.click), cool subtle light background, dark version.
- S2: "nada mas me gustaria que todo el texto se consuma por un json" — every user-visible string (including diagram labels and accessibility text) comes from JSON; components hold no copy.
- S3: "y ademas que sea en ingles y español" — `es.json` and `en.json` with the same keys; a visible ES/EN switch.
- S4: Decisions (2026-12-11): new branch, not main; Vite + React + TS replaces Create React App; replace all old components; LinkedIn/GitHub/Email URLs and the CV file stay as placeholders in the JSON.

## Tasks
- T1 (S4): Replace CRA with Vite + React + TS scaffold, tests runner — route inline — commit: pending
- T2 (S1-S3): Content JSON es/en, language + theme state, components ported from design 04, tests — route inline — commit: pending
- T3 (S1, S4): Verify build/tests, README (run, content editing, deploy notes `dist/`), sitemap domain — route inline — commit: pending

## Log
- L1: "esta perfecto, ya puedes construir, pero antes, nada mas me gustaria que todo el texto se consuma por un json, no se si se peuda hacer esto. y ademas que sea en ingles y español"
- L2: Answers: write in C:\proyectos\natalialeal-dev.com on a new branch; Vite + React + TS; replace everything; placeholders for links and CV.
