# Browser-based Python practice — pilot

One exercise on For loops. Keep the existing topic template until the pilot is verified. The shared editor is an iframe, using plain HTML/CSS/JS and a module Web Worker with a pinned Pyodide CDN release. The runtime loads only on Run. Stop terminates the worker; Reset restores starter code. Runs use fresh globals, although imported module state can persist until reset. No input(), third-party packages, grading, saved progress or notebook support in this pilot. The iframe URL currently targets the published GitHub Pages site; standalone local testing can serve assets/practice via a local HTTP server.

## Acceptance checks

- Pages build succeeds and practice/index.html is deployed with its CSS and JS files.
- For loops page renders a readable inline editor and the standalone link works.
- Run starter prints 0, 2, 4, 6, 8; modify to odd values and rerun.
- Syntax errors are shown; infinite loops can be stopped and automatically time out; rerun works after Stop; Reset restores starter.
- Test first load and keyboard/mobile usability. No Python download until Run.

After passing these checks, choose a reusable exercise-data format and update the topic template. Do not expand the exercise inventory before validation.

## Theme integration

The embedded editor follows the book's light/dark class and iframe colour scheme. A same-origin observer updates the editor on theme changes without resetting code or output; the standalone editor follows browser preferences. Verify both theme switches on the published For loops page.

## Second iteration

Starter code now comes from the iframe URL query parameter. Three independent PMC exercises are provided on For loops; see exercise-authoring.md. Browser validation of this iteration is pending.

## Current limitation and follow-up (27 December 2026)

Interactive `input()` remains unsupported: the worker's stdin callback returns no input. Course slides and reference exercises use explicitly labelled simulated input strings; actual prompts require a local interpreter. Implementing interactive stdin is a separate development task. Before changing the runtime, evaluate prompt UX, worker communication, cancellation/timeouts, iframe isolation and accessibility. Preserve the current URL-based starter-code workflow.
