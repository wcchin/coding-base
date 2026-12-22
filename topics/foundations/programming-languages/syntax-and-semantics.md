# Syntax and semantics

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Python](python.md)

## Overview

Syntax describes the form of a valid program; semantics describes what it means when executed.

## Motivation

Distinguishing syntax problems from incorrect logic helps you debug without changing code at random.

## Concept

A syntactically valid assignment has a target and expression. Expressions have values; statements perform actions. Keywords such as if and for have special roles. Identifiers name objects and must follow language rules; Python permits Unicode identifiers, though descriptive lowercase ASCII names are a practical convention. Syntax errors prevent normal execution of that code. Valid syntax can still cause a runtime error or an incorrect result.

## Implementation

```python
distance = 8
rate = 2
print(distance * rate)
```

Expected output:

```text
16
```

## Examples

If the intended cost is distance times rate, multiplication is correct. Replacing * with + produces legal Python but a different result. Missing a closing parenthesis is instead a syntax error.

## Common mistakes

Do not equate a successfully executed program with a correct program. Test against the intended meaning.

## Practice

### Predict — Apply the concept

Would print(distance + rate) be valid syntax with the supplied variables? Would it fulfil the cost requirement?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=distance%20%3D%208%0Arate%20%3D%202%0Aprint(distance%20%2B%20rate)
:width: 100%
:title: Predict — Syntax and semantics
:::

:::{admonition} Hint
:class: dropdown
The expression is legal; compare its result with the required operation.
:::

:::{admonition} Solution / self-check
:class: dropdown
It prints 10, but the required cost is 16.
:::

## Related topics

- [Programming errors](../../problem-solving/testing-and-debugging/programming-errors.md)
- [Code tracing](../../problem-solving/testing-and-debugging/code-tracing.md)
