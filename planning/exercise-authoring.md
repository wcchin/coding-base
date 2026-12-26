# Practice authoring (PMC)

Use ordinary Markdown headings and instructions, followed by the existing MyST iframe directive. No custom parser is needed. Encode starter Python using JavaScript encodeURIComponent or Python urllib.parse.quote(code, safe=""). The code query parameter is decoded by URLSearchParams. Use short snippets; for long exercises revisit the data format. Example:

```markdown
### Modify — Update a price

Change the price to 12 and run.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=price%20%3D%2010%0Aprint%28price%29
:width: 100%
:title: Modify — Update a price
:::
```

Hints and solutions use standard MyST dropdown admonitions. Predict asks for a mental trace before Run; Modify provides working or incomplete code; Create provides a blank or minimal starter. Each iframe has its own lazy-loaded worker for isolation; runtime sharing is deferred. No automated grading. Keep private assessment solutions out of the public site. Test multiple editors, Reset, Stop, theme, and output before scaling.

For interactive-input examples, use a fixed string in the iframe and label it as simulated input. Provide the original `input()` example for local execution where appropriate. The browser editor does not currently provide interactive stdin.
