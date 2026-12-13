# Objects and references

*Status: draft — pilot reading, pending review.*

**Prerequisites:** [Variables](variables.md).

## Overview

Distinguish names from the objects to which they refer.

## Motivation

Understanding bindings prepares students for later collection mutation and function arguments.

## Concept

A name refers to an object. More than one name can refer to the same object. Assignment binds a name to the object produced by the right-hand expression; it does not generally copy the object. With immutable numbers, arithmetic creates or obtains a result object rather than changing the original number.

## Implementation

Trace names and values; do not infer physical memory addresses.
```python
a = 10
b = a
a = 20
print(a, b)
```


## Examples

After b = a, both names refer to the value 10. After a = 20, a refers to 20 while b still refers to 10.

## Common mistakes

Do not assume a and b become permanently linked. Mutable objects introduce additional behaviour covered later.

## Practice

### Predict — Two names

Predict what is printed after one name is rebound.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=a%20%3D%203%0Ab%20%3D%20a%0Ab%20%3D%20b%20%2B%202%0Aprint(a%2C%20b)
:width: 100%
:title: Predict — Two names
:::

:::{admonition} Hint
:class: dropdown
Assignment changes the target name.
:::

:::{admonition} Solution / self-check
:class: dropdown
Expected: 3 5.
:::

## Related topics

- [Variables](variables.md)
- [Assignment](../../operations/expressions-and-statements/assignment.md)
- [Mutability and immutability](mutability-and-immutability.md)
