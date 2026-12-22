# Boolean values

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Values and literals](values-and-literals.md)

## Overview

Boolean values represent truth with the two literals True and False.

## Motivation

They let programs represent whether a condition holds and make decisions accordingly.

## Concept

Comparisons produce bool results. Boolean operations combine or negate these results. Conditions also use truth-value testing: zero, empty strings and empty collections are falsey; most other objects are truthy. The string "False" is non-empty, so bool("False") is True. For clarity beginners can start with explicit comparisons.

## Implementation

```python
print(3 < 5)
print(bool(0))
print(bool("False"))
print(bool(""))
```

Expected output:

```text
True
False
True
False
```

## Examples

A rainfall reading of zero is falsey but is still a valid measurement. Do not use truthiness to mean data are absent if zero is valid; decide an explicit missing-data representation.

## Common mistakes

Capitalisation matters: True and False are Boolean literals; quoted text is not a Boolean.

## Practice

### Predict — Apply the concept

Predict whether each string is truthy.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(bool(%220%22))%0Aprint(bool(%22%22))
:width: 100%
:title: Predict — Boolean values
:::

:::{admonition} Hint
:class: dropdown
A non-empty string is true regardless of its spelling.
:::

:::{admonition} Solution / self-check
:class: dropdown
True and False.
:::

## Related topics

- [Comparison operations](../../operations/expressions-and-statements/comparison-operations.md)
- [Logical operations](../../operations/expressions-and-statements/logical-operations.md)
