# Renovación natalialeal-dev.com (natleal.click)
Port the approved design `C:\proyectos\ev\design\portfolio-backend\04-cv-portada.html` to a Vite + React + TS site.
Branch `feat/renovacion`; push, merge and deploy stay with Natalia.

## Specs
- S1: Build the approved design 04 ("esta perfecto, ya puedes construir"): header with brand, nav, theme toggle; hero (role line, cover-letter copy, "Descargar CV" + "Contactar", quick-facts card without heading); "Encontrame en" social cards; "Cómo trabajo" with the "Cómo hice esta página" hosting diagram and its 3 step cards; Stack; footer. Purple accent `#BF0AB7` (from natleal.click), cool subtle light background, dark version.
- S2: "nada mas me gustaria que todo el texto se consuma por un json" — every user-visible string (including diagram labels and accessibility text) comes from JSON; components hold no copy.
- S3: "y ademas que sea en ingles y español" — `es.json` and `en.json` with the same keys; a visible ES/EN switch.
- S4: Decisions (2026-12-11): new branch, not main; Vite + React + TS replaces Create React App; replace all old components; LinkedIn/GitHub/Email URLs and the CV file stay as placeholders in the JSON.

## Tasks
- [x] T1 (S4): Replace CRA with Vite + React + TS scaffold, tests runner — inline — commit: 0cc5016
- [x] T2 (S1-S3): Content JSON es/en, language + theme state, components ported from design 04, tests — inline (worker failed on quota) — commits: 6ba4508, 5e1ce73
- [x] T3 (S1, S4): README, sitemap (in 0cc5016); `npm test` 13/13, typecheck and build pass. Verification done inline by the parent at Natalia's request ("hazlo tu"), NOT independent: 4 mutations caught by tests/tsc, 72/72 design strings present in es.json, CSS variables and 32/32 SVG shapes match design 04, npm audit 0 vulnerabilities. Pending: Natalia's visual check, native review (due, high: item 5), independent verify after subagent quota resets.

## Log
- L1: "esta perfecto, ya puedes construir, pero antes, nada mas me gustaria que todo el texto se consuma por un json, no se si se peuda hacer esto. y ademas que sea en ingles y español"
- L2: Answers: write in C:\proyectos\natalialeal-dev.com on a new branch; Vite + React + TS; replace everything; placeholders for links and CV.
- L3: Worker gentle-ai-worker failed on quota (resets 6:00 p.m.) before writing anything; Natalia chose "Hacelo vos directo ahora".
- L4: gentle-ai-verify also failed on quota. Natalia: "hazlo tu" (inline verification).
- L5: "guarda los avances en engram y genera los docx para ponerlos igual en la pagina para descargar". Answers: remove the phone from the public CV; "solo pon la fecha fin en macropay que fue noviembre 2026, y pon +10 igual en el cv"; use the real LinkedIn/GitHub/email in links.json.
