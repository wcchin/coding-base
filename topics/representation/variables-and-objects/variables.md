# Variables

*Status: draft — pilot reading, pending review.*

**Prerequisites:** [Values and literals](../values-and-data-types/values-and-literals.md).

## Overview

Use names to refer to values and trace changes to those bindings.

## Motivation

Named quantities make programs readable and allow reuse.

## Concept

A variable in Python is a name bound to an object. Assignment creates or changes a binding. A name is not a fixed-type storage box. Identifiers are case-sensitive; beginners should use descriptive letters, digits (not first), and underscores, avoiding keywords.

## Implementation


```python
fare = 2
print(fare)
fare = 3
print(fare)
```


## Examples

Name each expense before calculating a total.
```python
food = 12
transport = 4
total = food + transport
print(total)
```


## Common mistakes

`Fare` and `fare` are different names. Reading an unbound name raises NameError. Reassigning a name does not automatically recompute earlier results.

## Practice

### Predict — Changing a binding

Trace the value of x after each assignment.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=x%20%3D%204%0Ay%20%3D%20x%0Ax%20%3D%209%0Aprint(x%2C%20y)
:width: 100%
:title: Predict — Changing a binding
:::

:::{admonition} Hint
:class: dropdown
Track each name separately.
:::

:::{admonition} Solution / self-check
:class: dropdown
Expected: 9 4.
:::

## Related topics

- [Objects and references](objects-and-references.md)
- [Assignment](../../operations/expressions-and-statements/assignment.md)
