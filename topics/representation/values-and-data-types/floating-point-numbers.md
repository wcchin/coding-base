# Floating-point numbers

*Status: draft — pilot reading, pending review.*

**Prerequisites:** [Values and literals](values-and-literals.md).

## Overview

Recognise `float` values and their approximate representation.

## Motivation

Measurements and prices can have fractional parts.

## Concept

A float represents a number with finite binary precision. Some decimal fractions cannot be represented exactly; arithmetic can expose rounding differences.

## Implementation


```python
print(2.5 + 1.25)
print(0.1 + 0.2)
```


## Examples

Estimate the cost of three meals at 4.50 each.
```python
print(3 * 4.50)
```


## Common mistakes

Do not assume every decimal fraction is exact. For exact money calculations, integer cents are a useful alternative; formatting for display does not change underlying precision.

## Practice

### Predict — Fractional values

Predict whether both lines print exactly the same text.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(0.3)%0Aprint(0.1%20%2B%200.2)
:width: 100%
:title: Predict — Fractional values
:::

:::{admonition} Hint
:class: dropdown
Binary floating-point approximation matters.
:::

:::{admonition} Solution / self-check
:class: dropdown
Typically 0.3 and 0.30000000000000004.
:::

## Related topics

- [Integers](integers.md)
- [Values and literals](values-and-literals.md)
