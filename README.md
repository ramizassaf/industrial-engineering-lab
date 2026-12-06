# Industrial Engineering Interactive Lab

A free, bilingual (English and Arabic) browser laboratory for learning core industrial engineering and operations research models. The project is designed for classroom demonstrations and independent exploration: change inputs, observe outputs, and connect the calculations to their assumptions.

## Run it

Open `index.html` in a modern browser. The library and player pages need the `tools/` and `catalog.js` files beside it. No build step, server, API key, paid service, account, or backend is required. The app is static and can be hosted on GitHub Pages.

## Landing page

`index.html` opens with a live linear program: a plant with two products and three capacity limits. Move the two profit sliders and the iso-profit line, the best corner and the objective value update. Ties show the optimal edge, which demonstrates multiple optima. Below it, an index lists all 25 tools by topic.

The five calculator modules from earlier versions (LP, transportation, newsvendor, M/M/1, forecasting) were removed from the landing page for a redesign. They remain in the git history (commit `32b3163`).

## Library of practice tools and games

The `tools/` folder holds 25 standalone pages: games, tutorials, tools and practice sets for the same topics. Open `library.html` to filter them by topic and type, or search in English or Arabic. `play.html?tool=<id>` opens one tool inside the lab with a back link and a next-in-topic button.

| Topic | Tools |
|---|---|
| Linear programming | `lp-graphical-solver` (tool), `lp-special-cases` (practice), `sensitivity-analysis` (tutorial), `degeneracy` (tutorial), `big-m-two-phase` (tutorial), `simplex-sudoku` (game), `lp-blocks-graph-quest` (game), `lp-quest-build-the-model` (game), `lp-ip-quiz` (practice) |
| Transportation and routing | `transportation-assignment` (tutorial), `bread-route` (game) |
| Inventory and supply chain | `ddmrp-flow-master` (game) |
| Simulation and probability | `dump-truck-dispatch` (tutorial), `monte-carlo-business` (tutorial), `probability-distributions` (tutorial) |
| Work measurement and cost estimation | `work-sampling-lab` (tool), `shift-planner-time-study` (game), `labor-analysis-lab` (practice), `cost-detective` (game), `plant-shift-material-cost` (game), `material-cost-lab` (game), `ledger-quest` (game) |
| Quality | `scrap-vs-rework` (tutorial) |
| Engineering economics | `financial-decisions-lab` (game), `break-even-location` (tool) |
| Computer applications | `calie-2026` (course, in its own folder) |

## CALIE 2026 lab report

CALIE now has its own website at https://ramizassaf.github.io/calie-2026/ (repo `ramizassaf/calie-2026`), and the library entry opens it. `calie-2026/` keeps a copy of the Computer Applications Lab for Industrial Engineers (CALIE), a 19-lab course (14 core labs and 5 extension labs), for links already shared. The course is in English.

| Path | Contents |
|---|---|
| `calie-2026/index.html` | Lab report: the 19 labs, extra resources, test banks, solutions, dataset index, downloads, Moodle notes |
| `calie-2026/Week01/` to `Week19/` | One self-contained page per lab (styles and figures embedded), an annotated reference list, and a `datasets/` folder (76 files in total, including `shopfloor.db`) |
| `calie-2026/test-banks/` | `quiz-labs1-5.html` (40 questions) and `cloze-analytical.html` (8 CLOZE questions, 48 blanks) with answer keys, plus the Moodle GIFT files and plain-text keys |
| `calie-2026/solutions.html` | Worked solutions to all 19 assessments |
| `calie-2026/extras/` | Lab 6 extra: Google Sheets for visualisation |
| `calie-2026/downloads/` | Full manual PDF, solutions PDF, bundle of PDFs and datasets, Moodle package, Lab 4 Notion slides |

The test-bank pages and solutions include answer keys and are public.

### Add a tool

1. Save the page as `tools/<id>.html`. It must run as a static page.
2. Add an entry to `catalog.js` with the same `id`, a topic, a type, and a title and description in English and Arabic.
3. The landing page, the library and the player pick it up with no other change.

### Notes

- Each tool keeps its progress in your browser's local storage under its own prefix (`ie-lab:<id>:`), so tools do not overwrite each other.
- Some tools load fonts from Google Fonts. Cost Detective loads React from cdnjs. All other logic runs locally.
- Language and theme choices are shared across the lab, the library, and the player.

## Assumptions and limitations

- This is an educational resource, not a solver service. Check numerical results before operational use.
- The landing-page LP has fixed constraints and integer profits from 0 to 10. Use the LP graphical solver in the library for your own models.
- Each tool states its own assumptions on its page.

## Accessibility and language

Use the language control to switch between English and Arabic. Arabic uses right-to-left layout. Controls have labels, results announce updates, the graph has an accessible description, keyboard focus is visible, the draw-in animation respects reduced-motion settings, and the layout adapts to narrow screens. A theme control switches between light and dark palettes.

## License

Released under the MIT License. See [LICENSE](LICENSE).

