# Strings

*Status: draft — pilot reading, pending review.*

**Prerequisites:** [Values and literals](values-and-literals.md).

## Overview

Represent text using `str`.

## Motivation

Names, labels and identifiers may look numeric but need text representation.

## Concept

A string is an immutable sequence of Unicode characters. Quotes delimit string literals; they are not part of the value.

## Implementation


```python
print("Bus")
print("Bus" + " fare")
print("007")
```


## Examples

Keep the leading zero in an identifier by storing it as text.
```python
route = "007"
print(route)
```


## Common mistakes

Text containing digits is not automatically a number. `"5" + "2"` produces `52`.

## Practice

### Modify — Label an expense

Change the labels to print Bus fare.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(%22Train%22%20%2B%20%22%20ticket%22)
:width: 100%
:title: Modify — Label an expense
:::

:::{admonition} Hint
:class: dropdown
Change both string literals.
:::

:::{admonition} Solution / self-check
:class: dropdown
Use `print("Bus" + " fare")`.
:::

## Related topics

- [Values and literals](values-and-literals.md)
- [Variables](../variables-and-objects/variables.md)
