# Tuples

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Lists](lists.md), [Mutability and immutability](../variables-and-objects/mutability-and-immutability.md).

## Overview

A tuple is an ordered, immutable sequence. It is often used to group a fixed number of related values.

## Motivation

Coordinates and compact records can be represented as groups of fields that should not be reassigned individually.

## Concept

Construct tuples with comma-separated values, commonly enclosed in parentheses. The comma is essential for a one-item tuple: `(5,)`. Tuples support indexing, slicing, iteration and unpacking. A tuple's positions cannot be reassigned; however, referenced mutable objects may still change. Use a list when membership or sequence length needs regular modification.

## Implementation

```python
point = (3, 7)
x, y = point
print(x, y)
print(point[0])
print((5,))
```

Expected output:

```text
3 7
3
(5,)
```

## Examples

Two coordinate values are unpacked into two names. Unpacking with the wrong number of names raises ValueError unless an appropriate starred target is used. A named record or dictionary may be clearer when a group has many fields.

## Common mistakes

Parentheses alone do not make a tuple: `(5)` is the integer 5. Tuple immutability does not imply every nested object is immutable.

## Practice

### Create — Apply the concept

Represent a rectangle with its length and width as a tuple. Unpack the tuple and calculate the area for dimensions 8 and 3.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Define%20and%20unpack%20the%20tuple%0A%23%20Print%20area
:width: 100%
:title: Create — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Use two names on the left side of an assignment.
:::

:::{admonition} Solution / self-check
:class: dropdown
`length, width = (8, 3)` and `print(length * width)` produce 24.
:::

## Related topics

- [Sequences](sequences.md)
- [Structured records](../persistent-data/structured-records.md)
