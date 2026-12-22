# Debugging

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Programming errors](programming-errors.md), [Code tracing](code-tracing.md)

## Overview

Debugging is the systematic process of identifying the cause of a program behaviour that differs from its specification and correcting it.

## Motivation

A repeatable method is more effective than guessing and changing many lines at once.

## Concept

Reproduce the issue with a minimal input. Write down expected and actual results. Read any traceback, identify the relevant source line, and trace values or inspect them with a debugger. Form a hypothesis and make one targeted change. Run the failing test again and check previous cases for regression.

## Implementation

```python
distance = 12
hours = 3
speed = distance / hours
print(speed)
```

Expected output:

```text
4.0
```

## Examples

If an earlier version reported 36, inspect the expression and see whether multiplication was used instead of division. The intermediate values distance=12 and hours=3 are correct; the issue is the operation. Test another case and state that hours must be positive.

## Common mistakes

Printing many values without a hypothesis may obscure the issue. A fix that works on one input may break another.

## Practice

### Modify — Apply the concept

Diagnose and repair the calculation so the program prints speed in km/h.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=distance%20%3D%2012%0Ahours%20%3D%203%0Aspeed%20%3D%20distance%20*%20hours%0Aprint(speed)
:width: 100%
:title: Modify — Debugging
:::

:::{admonition} Hint
:class: dropdown
Compare the required units with the arithmetic operation.
:::

:::{admonition} Solution / self-check
:class: dropdown
Use distance / hours; the output should be 4.0.
:::

## Related topics

- [Code tracing](code-tracing.md)
- [Program development process](../program-design/program-development-process.md)
- [Test cases](test-cases.md)
