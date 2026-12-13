# Integers

*Status: draft — pilot reading, pending review.*

**Prerequisites:** [Values and literals](values-and-literals.md).

## Overview

Represent whole-number quantities with `int`.

## Motivation

Counts and quantities often require exact whole-number arithmetic.

## Concept

Python integers represent positive, negative and zero whole numbers, with arbitrary precision subject to memory. Arithmetic can produce a different type.

## Implementation


```python
print(7 + 3)
print(7 - 3)
print(7 * 3)
print(7 / 3)
```


## Examples

A household buys three items costing 4 dollars each.
```python
quantity = 3
price = 4
print(quantity * price)
```


## Common mistakes

`/` produces a float even when the result is mathematically integral. Do not put quotes around a number intended for arithmetic.

## Practice

### Modify — Item count

Modify the example for five items costing 4 each.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=print(3%20*%204)
:width: 100%
:title: Modify — Item count
:::

:::{admonition} Hint
:class: dropdown
Change the count.
:::

:::{admonition} Solution / self-check
:class: dropdown
Expected: 20.
:::

## Related topics

- [Floating-point numbers](floating-point-numbers.md)
- [Values and literals](values-and-literals.md)
