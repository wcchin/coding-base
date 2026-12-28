# CodingBase Content Authoring Guide

Version 1.2 — instructor-approved editorial standard, frozen 22 December 2026. Technical verification of the pilot pages remains pending. Navigation structure updated 29 December 2026 without changing the approved editorial page template.

## 1. Purpose and audience

CodingBase is a course-independent knowledge base for programming and computational problem-solving. Its immediate audience includes absolute beginners and non-computing majors; write for independent learning and future reference, not only for one semester. Python 3 is the initial implementation language. Explain general concepts in transferable terms, then make language-specific behavior explicit.

The four navigation domains are Foundations (how computation works), Data (what we work with), Process (what we do with it), and Problem-solving (how concepts are combined). Data comprises internal representation and external representation; Process comprises operations and control flow. These components interact and are not mutually exclusive categories. Existing topic paths are retained for stable links. Retain the inventory and existing paths unless a demonstrated gap warrants change. One page should answer one principal conceptual question. Link rather than duplicate an explanation owned by another page.

Course-specific lecture sequences, assessment materials and student data belong in private course repositories. CodingBase is broader than the CMS syllabus: prepare both core (P0) and supplementary benchmark (P1) readings; defer P2 enrichment until priorities are met. These priorities are internal scheduling labels, not difficulty labels or declarations that topics are compulsory or examinable. CS1010HS slides, videos and labs must independently and explicitly cover all CMS requirements. Do not substitute a CodingBase link for instruction.

## Reference benchmarks (21 December 2026)

Use the [NUS CS1010 course website](https://cs1010.org/) alongside the existing CS1010S benchmark, notably its [lecture sequence](https://cs1010.org/about-cs1010/lecture-schedule), [lab activities](https://cs1010.org/labs/) and [exercise volumes](https://cs1010.org/exercise-volumes/). Adapt conceptual depth rather than C-specific mechanics or exercise wording. Informal correctness reasoning, input/output contracts, index boundaries and recursive problem-solving deserve explicit treatment; do not require advanced proof or recursion techniques for all beginners. Use original Python examples. Maintain Predict–Modify–Create in reference pages and optionally ask learners to investigate and verify their predictions.

## 2. Inputs to each generation batch

Before writing, read the current topic inventory, actual target page, this guide, [topic template](../templates/topic.md), [exercise authoring guide](exercise-authoring.md), and relevant existing prerequisite/related pages. For a course-prioritized batch, use the current private syllabus mapping as scheduling context without publishing private assessment or planning content.

Record the topic's scope, prerequisites, desired learner outcomes and priority. Identify overlaps or missing dependencies. Update existing pages in place, preserving correct material, links and working exercises; do not overwrite reviewed content or change unrelated files. Propose genuine scope changes before adding more topics.

## 3. Standard page structure

Use the template and retain this consistent order where useful. Headings should make a page easy to consult; omit a section only when genuinely inapplicable.

| Section | Authoring instruction |
|---|---|
| Title and prerequisites | Plain topic title. Link the minimum concepts needed to understand the page; avoid chronological/week references. |
| Overview | Define the concept accurately and state the learner's immediate task or capability. |
| Motivation | Explain what problem the concept addresses; use a concrete situation when helpful. |
| Concept | Develop the mental model, explain behavior and constraints, articulate how/why it works, and distinguish closely related concepts. |
| Implementation | Show minimal Python 3 syntax and explain its behavior. Omit if the topic is genuinely language-independent or non-executable. |
| Examples | Build from a small worked example to a realistic application where it adds meaning. Trace changes or explain outputs. |
| Common mistakes | Identify plausible novice misconceptions, demonstrate the failure or incorrect assumption and show the correction. |
| Practice | Optional, when useful: a small number of purposeful Predict, Modify and Create activities; consider Socratic questioning to support reasoning; include self-checks and hints. |
| Related topics | Link complementary concepts and next useful steps. |

Keep readings focused: typically 500–900 words plus code for a substantial programming concept; shorter is appropriate for small concepts, and longer only when the explanation genuinely needs it. Do not add filler to meet a length target. Use clear prose, descriptive headings and consistent terminology.

## 4. Pedagogical standards

- Start from the conceptual purpose, not a catalogue of syntax. Distinguish semantic behavior from implementation.
- Assume a novice who can follow prerequisites, but does not know undeclared notation, Python features, algorithms or disciplinary jargon.
- Explain code using mental models: values, name binding, objects, references, control flow, call frames, representations and state changes.
- Use plain language without misleading analogies. In Python a variable is a name bound to an object; distinguish rebinding from mutation, equality from identity, parameter binding/object sharing from traditional call by reference, and syntax from runtime behavior.
- Use meaningful examples, including everyday contexts and occasional geography, environment or social-science examples. Keep the general programming principle central. State units and assumptions where relevant, and use small synthetic data.
- Show a concrete worked trace when the state changes (e.g., loop counters, accumulator values, nested references, recursion). A small table is often clearest; use a diagram only when it clarifies the relationship and label it accurately.
- Introduce one new idea at a time; avoid comprehensions, advanced library calls or clever shortcuts when a beginner's loop or function teaches the intended concept better. Advanced alternatives can be clearly separated.
- Treat testing and debugging as recurring practices. Include normal, boundary and invalid-input cases where relevant; explicitly state preconditions and error behavior.

### Visual explanations (where applicable)

Use purposeful diagrams, graphs and visual traces when they clarify a mental model that is harder to understand from prose or code alone. They are not required on every topic. The existing text, runnable examples and practice remain the primary teaching materials.

| Concept | Useful visual form |
|---|---|
| Variables, references, mutation, aliasing | Name-to-object diagrams; before/after states |
| Control flow | Branching or execution-flow diagrams, or trace tables |
| Functions and recursion | Call frames, call trees, and state transitions |
| Collections and data representation | Indexed arrays, nested structures, tables or record diagrams |
| Searching, sorting and algorithms | Step-by-step state diagrams and comparisons; plots for quantitative growth |
| Problem formulation and design | Input–process–output and decomposition diagrams |

Choose the simplest form that makes the relationship clear. Use original SVG assets for precise conceptual illustrations (stored under assets/diagrams/ and embedded by relative Markdown image links); use a trace table if it is clearer, and Mermaid only where it offers a meaningful advantage and renders reliably. Use static illustrations before considering interactive animation. Avoid decorative illustrations and introducing tools merely to visualise an uncomplicated concept.

Show only relevant state; explain what arrows, labels and colours mean. Align comparable states, use consistent visual encodings, and distinguish names from objects, reassignment from mutation, and logical references from physical addresses. Every visual must correspond to the exact code or explanation, have meaningful alternative text, work in light and dark themes, remain legible on a phone, and be checked in the rendered book. Do not rely on colour alone.

The Variables editorial pilot demonstrates name binding versus object mutation. Preserve the four-domain inventory and avoid duplication; link to deeper readings where appropriate.

## 5. Python examples and practice

Use self-contained Python 3 examples that run as displayed. Prefer standard library and built-ins; avoid installations, network dependencies, machine-specific paths and non-determinism. Label intentionally erroneous or incomplete examples so they are not mistaken for runnable solutions. Use descriptive snake_case names and consistent indentation, no unnecessary boilerplate, and verify outputs against the explanation. Separate input, printed output and return values. If an example uses files, provide a tiny reproducible fixture and describe file handling.

Use the [Predict–Modify–Create exercise authoring guide](exercise-authoring.md) for interactive practice:

- **Predict:** ask learners to reason or trace before running, not merely observe output.
- **Modify:** give a meaningful change to working or incomplete code and specify the desired behavior.
- **Create:** state inputs/outputs or acceptance criteria; give minimal scaffolding.
- Use the existing MyST iframe and Pyodide practice editor for short executable tasks when appropriate. Conceptual, tracing and design tasks can remain ordinary Markdown.
- Keep hints optional and solutions/checks in dropdowns, never expose private assessment questions or answers.
- Verify URL encoding, expected outputs and the actual browser editor. No claim of browser validation until tested. Use independent runnable plain code where an iframe does not materially help.

### Socratic inquiry in practice (optional)

Keep the explanation-first topic structure and direct worked examples as the standard for reference readings. Consider Socratic inquiry only within practice activities, where it helps learners reason independently. Practice is optional for topics that do not benefit from exercises.

Use one or a short sequence of purposeful questions to elicit predictions, reasoning, assumptions, counterexamples, alternative approaches or generalisation. For example, ask learners what a program will output, why, which assumption determines the result, and whether a small change would alter it. Invite learners to investigate or run code after reasoning, then check their understanding with an optional hint and a concise explanation. Do not turn all exercises into dialogues or force questioning where a direct task is clearer. Retain Predict–Modify–Create as the main practice framework; inquiry complements it rather than replacing it. The instructor approved this practice approach on the two pilot pages on 22 December 2026. Verify technical behavior in the rendered book before scaling publication.

## 6. Editorial and technical quality gates

Before a page is proposed for review:

- [ ] Scope matches the topic and no prerequisite is used without explanation or a link.
- [ ] Definitions, terminology, behavior, examples and claims are accurate.
- [ ] The mental model and motivation are understandable to a beginner.
- [ ] Every runnable code example executes and outputs match; intentionally failing snippets are labelled.
- [ ] Practice instructions and checks are unambiguous and consistent with examples.
- [ ] Prerequisite and related links resolve; navigation and inventory match new paths.
- [ ] MyST syntax builds successfully; interactive examples are tested where present.
- [ ] No unlicensed copied content, student/private materials, invented facts, or unresolved TODO in the assigned reading.
- [ ] Review language, accessibility, visual clarity and mobile layout where relevant.
- [ ] Where visuals are used, confirm they accurately match code states, arrows and labels are unambiguous, assets resolve, and the rendered figure remains legible in both themes and on mobile.

Use author-created examples and cite external material when actually relied on. Original explanatory content uses CC BY-NC-ND 4.0 and original executable code uses MIT, as confirmed by the author. See [Licensing and attribution](../licensing.md). Do not assume third-party material is covered by these licences or copy proprietary examples.

Use status labels honestly: **planned** = scope/placeholder; **draft** = written, awaiting review; **reviewed** = the instructor has accepted editorial/pedagogical quality and relevant checks have passed. Do not imply official approval or mark draft content reviewed merely because AI wrote or executed code. Record build or interactive testing limitations.

## 7. AI-assisted workflow and responsibilities

1. **Instructor and assistant:** agree on scope, priorities and two pilot pages. Start with Variables (mental model) and For loops (execution and practice).
2. **Assistant:** inspect current files; draft or refine the two pages following this guide; check examples, exercises, links and build as available. Provide a concise review summary and outstanding limitations.
3. **Instructor:** review representative pages for accessibility, conceptual depth, terminology, example relevance, exercise difficulty and desired length. Give targeted feedback rather than line-editing all subsequent pages.
4. **Assistant:** incorporate accepted feedback into the guide and template, record the approved pilot standard, then author small batches in prerequisite/teaching-priority order. Reuse content rather than duplicate it in slides.
5. **Instructor and assistant:** check one representative page per new topic type and resolve flagged issues. Review the coverage matrix for each planned course week. Publish verified changes in small, traceable commits; keep draft status visible until acceptance.

**Editorial approval (22 December 2026):** The instructor approved the Variables and For loops pilot content, topic template, exercise and hint format. Retain the explanation-first style, optional Socratic inquiry within Predict–Modify–Create practice, separate hints/self-checks and selective visual explanations. This editorial baseline is frozen for the next batch. Complete remaining build/browser checks before scaling publication; the pilot pages are editorially accepted but not yet marked fully reviewed. Do not redesign the hierarchy, toolchain or teaching framework merely to improve an already usable draft. Change the guide only to resolve recurring substantive problems; keep optional enhancements in the backlog.
