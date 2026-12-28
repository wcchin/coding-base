# Development status

- [x] Establish Jupyter Book 2 skeleton and topic hierarchy
- [x] Generate placeholder topic pages
- [ ] Verify deployed website and navigation
- [x] Develop the eight originally identified pilot topics (all have readings; only Variables and For loops are instructor-approved editorial pilots)
- [x] Draft versioned Content Authoring Guide
- [x] Refine Variables and For loops as representative draft pilots under guide v1.1
- [x] Instructor approves Variables and For loops pilot content, topic template, exercises and hints (22 December 2026); freeze editorial guide v1.2 for subsequent batches
- [ ] Complete pilot browser/build checks, including interactive exercises, rendered diagram and cross-links, before scaling publication
- [x] Batch 1: Weeks 1–2 — 36 target readings, 28 placeholders developed; existing readings retained (Indexing later refined for beginners)
- [x] Batch 2: Weeks 3–6 — 24 target readings, 20 placeholders developed; Edge cases refined for beginners
- [x] Read back all 60 targeted pages; 48 new worked examples matched expected output and 37 exercise starters parsed successfully (22 December 2026)
- [ ] Review the batch readings, exercise solutions and actual rendered build/browser behavior (including diagrams, hints and iframe runtime) before course release
- [x] Batch 3: Weeks 8–11 — 32 target readings, 21 placeholders developed; 11 existing readings retained, including five already in Batches 1–2
- [x] Read back all 32 target readings and two new SVGs; 21 worked examples matched expected output and 24 exercise starters parsed; randomized search/sort/extremum and numerical recursion tests passed (22 December 2026)
- [ ] Review Batch 3 readings, rendered diagrams and browser-based practice (particularly virtual-file examples) before release
- [x] Batch 4: all 15 remaining topics — 11 placeholders developed; four existing drafts retained with improved hints/self-checks
- [x] Batch 4: 15/15 worked examples matched expected output; 13 exercise starters parsed; two original diagrams passed XML and read-back checks
- [x] Final source inventory check: 102/102 topics developed, no topic placeholders, 102 entries in concept index/inventory/MyST topic navigation, all relative topic links and five linked SVG figures resolve (22 December 2026)
- [ ] Final content quality review and technical release checks (JupyterBook build, deployed pages, mobile/light/dark rendering, interactive practice, hints and solutions)
- [x] Add eight benchmark-related reference topics with draft readings: Sequences, Abstract data types, Matrices and multidimensional collections, Multiple representations, Higher-order functions, Sequence processing, Divide and conquer, Abstraction barriers
- [ ] Review the eight new reference readings and validate worked examples and exercises
- [x] Register four additional CS1010 benchmark topics (loop invariants, pre/postconditions, structural recursion, recursive backtracking); draft readings pending review
- [x] Expand indexing and edge cases with boundary reasoning; draft readings pending review
- [ ] Validate the six new/refined readings and review them before assigning them
- [x] Populate all 102 topics at draft-content level

The 102-topic editorial scope and template are frozen for the first production batch; revise only for substantive issues. Visuals are used selectively as defined in guide v1.2. Licensing confirmed by the author: CC BY-NC-ND 4.0 for original content and MIT for original code. See [Licensing and attribution](../licensing.md).

## Production batches (22 December 2026)

Batches 1 and 2 complete at draft-content level; 60 targeted readings (48 new drafts, two earlier drafts refined, ten existing drafts/pilots retained unchanged). The approved Variables and For loops content is preserved. The target set includes scheduled reading links plus prerequisite/supporting topics; not all are required pre-class readings. Readiness still depends on instructor review, build and browser tests. The 102-topic inventory and approved guide v1.2 are unchanged. See the course's private delivery mapping for the weekly list.

## Batch 3 (22 December 2026)

Weeks 8–11: 32 targeted readings (21 new drafts, 11 existing readings retained). Five overlap with the initial 60, so 87 distinct topics are now covered by the three production batches. Two original diagrams illustrate binary-search interval narrowing and recursive call-stack unwinding; both SVG files passed XML validation and repository read-back. All 21 new worked examples matched expected output; 24 exercise starters parsed, including additional exercises for key concepts. Also checked linear/binary search, selection sort and maximum on 120 generated collection cases and numerical recursion on 100 inputs. All 32 target pages verified without placeholders; topic and figure paths checked. Instructor review, JupyterBook build, rendered diagram and actual practice editor tests remain outstanding. File examples use temporary reproducible fixtures; verify virtual file behavior in the practice environment. No changes to the 102-topic inventory, assessment or delivery sequence.

## Batch 4 and initial content production milestone (22 December 2026)

All 15 topics outside the previous production batches are now covered: 11 new drafts and four earlier readings refined with additional hints/self-checks. Two original SVG visuals explain binary place values and categorical bar charts. All 15 worked examples (including four retained readings) produced the expected results, 13 executable exercise starters passed parsing, and both SVG files passed XML validation. Read back all 102 topic files and confirmed no remaining planned-content placeholders; the 102-topic concept index, inventory and MyST navigation agree, and all internal topic references and five linked SVG figures resolve. This closes the frozen content-production scope, not the technical or editorial release gate. The approved pilot pages and guide v1.2 remain unchanged. Next: validate the deployed site and browser practice, then complete editorial review and prepare weekly CS1010HS delivery materials. Do not add new topics unless a substantive curriculum gap is established.

## Supplementary introductory reading (23 December 2026)

Added Problem-solving approaches as a separate supplementary draft reading for beginners (Pólya, Socratic inquiry and TOAD). The original 102-topic production scope is unchanged; the supplementary page is included in the navigation and inventory. Editorial review and deployed-page verification remain pending.

## Problem-solving integration (23 December 2026)

Linked the supplementary approaches reading to the existing program development process, developed the problem-solving and programming patterns overview pages, and added an original development-cycle diagram. The 102 core topics plus one supplementary reading remain unchanged. Rendered diagram and deployed-page checks are pending.

Added the supplementary draft reading Socratic inquiry in programming, with a worked debugging dialogue, self-questioning, AI-assisted learning guidance and a self-check exercise. Navigation, inventory and overview cross-link updated. Editorial and rendered-page review remain pending.

## Inquiry and problem-solving reference collection (23 December 2026)

Added ten supplementary draft readings and a category index; retained the existing overview and Socratic inquiry reading at their original paths. Navigation and concept inventory now include 102 core + 12 supplementary readings (114 total, excluding category indexes). TOAD remains a brief developing perspective in the overview only. No additional required or examinable course content. Source and link checks completed; editorial review, build and rendered-page checks remain pending.

## Weeks 1–2 alignment pass (27 December 2026)

Reviewed the readings linked from the first two lecture decks and the weekly pathway (including the Python and programming environments references). Aligned the conceptual framework to Data and Process (internal/external representation, operations/control flow) in the computational thinking reading, domain introductions, reading guide and weekly pathway. Expanded the representation overview and selected values/types, strings, conversion, arithmetic, indexing and input/output explanations to complement lecture examples. Preserved the instructor-approved Variables reading and unchanged navigation/URLs. Documented the current Pyodide input limitation; no runtime changes. This is a targeted content pass, not a final release approval or browser/build validation. Structural taxonomy reconsideration remains deferred until later lecture development.

## Data and Process navigation (29 December 2026)

Reorganised the Data and Process domains into internal representation, external representation, operations and control flow. Four component overview pages connect existing categories; the 102 core readings and 12 supplementary inquiry readings retain their existing source paths. Updated the concept index, topic inventory, reading guide, and editorial guide. The deployment and browser navigation still require verification.
