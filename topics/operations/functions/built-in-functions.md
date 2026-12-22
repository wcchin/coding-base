# Built-in functions

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](../../representation/variables-and-objects/variables.md)

## Overview

Built-in functions are operations Python makes available without an import. They help you carry out common tasks and inspect objects.

## Motivation

Using existing functions avoids reimplementing standard operations when the objective is not to practise their algorithms.

## Concept

Call a function by writing its name followed by parentheses and arguments. Some return a value (len, abs, int), others primarily perform an action (print). Read the expected inputs and result of each function. Do not use a built-in that bypasses the concept an exercise asks you to implement.

## Implementation

```python
label = "Park"
print(len(label))
print(abs(-5))
```

Expected output:

```text
4
5
```

## Examples

len returns the number of Unicode code points in this string; abs returns the magnitude of a number. print displays those results. Built-ins can be combined with expressions, e.g. len(label) + 1.

## Common mistakes

Avoid assigning names such as print or len because this can hide the built-in function.

## Practice

### Modify — Apply the concept

Use len to report the length of the label "Library" and abs to report the magnitude of -12.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=label%20%3D%20%22Park%22%0Aprint(len(label))%0Aprint(abs(-5))
:width: 100%
:title: Modify — Built-in functions
:::

:::{admonition} Hint
:class: dropdown
Change the arguments but retain the function calls.
:::

:::{admonition} Solution / self-check
:class: dropdown
7 and 12 on separate lines.
:::

## Related topics

- [Functions](functions.md)
- [Return values](return-values.md)
- [Type conversion](../../representation/values-and-data-types/type-conversion.md)
