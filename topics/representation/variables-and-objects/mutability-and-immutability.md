# Mutability and immutability

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](variables.md), [Objects and references](objects-and-references.md), [Lists](../collections/lists.md).

## Overview

Mutability describes whether an object's value or contents can change after the object is created. A name can always be rebound independently of whether its object is mutable.

## Motivation

When two names refer to the same collection, changing the collection through one name can affect what both names observe. Understanding this distinction prevents surprising effects in functions and data processing.

## Concept

Immutable objects include integers, floats, strings and tuples (the tuple's element references cannot change). Mutable objects include lists, dictionaries and sets. Assigning a name to a new object is rebinding, not mutation. Operations such as list.append and assigning to a list position change the same list object; a string operation returns a new string. A tuple may refer to a mutable list whose contents can change even though the tuple itself cannot be reassigned by index. The operator `is` tests identity; `==` tests equality. Avoid depending on implementation-specific reuse of immutable objects.

## Implementation

```python
a = [10]
b = a
a.append(20)
print(a, b, a is b)
a = [30]
print(a, b, a is b)
```

Expected output:

```text
[10, 20] [10, 20] True
[30] [10, 20] False
```

## Examples

In the first step, `a` and `b` refer to the same list. Appending updates that object's contents. In the second step, assigning a new list rebinds only `a`; `b` still refers to the original list.

![Before and after comparisons: rebinding changes which object x refers to, whereas mutation changes the shared list's contents without changing the bindings.](../../../assets/diagrams/rebinding-and-mutation.svg)

Strings provide a contrast: `word = word.upper()` rebinds `word` to an uppercase string; it does not alter the original string.

## Common mistakes

Do not assume `a = b` copies a collection. Also avoid the phrase 'mutating a variable' when the operation actually rebinds a name.

## Practice

### Predict — Apply the concept

Trace the two names before and after the append and subsequent reassignment.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=a%20%3D%20%5B1%2C%202%5D%0Ab%20%3D%20a%0Ab.append(3)%0Ab%20%3D%20%5B9%5D%0Aprint(a%2C%20b)
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Which operation changes the shared object, and which changes only the name?
:::

:::{admonition} Solution / self-check
:class: dropdown
[1, 2, 3] [9].
:::

### Modify — Separate bindings

Change the first assignment to make b an independent shallow copy of the flat list; test the effect of append.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=a%20%3D%20%5B1%2C%202%5D%0Ab%20%3D%20a%0Aa.append(3)%0Aprint(a%2C%20b)
:width: 100%
:title: Modify — Separate bindings
:::

:::{admonition} Hint
:class: dropdown
Use a.copy() for the flat list.
:::

:::{admonition} Solution / self-check
:class: dropdown
[1, 2, 3] [1, 2].
:::

### Create — Explain a function call

Write a function that appends an item to a list passed as an argument. Compare it with a function that rebinds its parameter to a new list.

:::{admonition} Hint
:class: dropdown
A parameter is a local name bound to the argument object.
:::

:::{admonition} Solution / self-check
:class: dropdown
Appending changes the caller's shared list; rebinding the parameter alone does not.
:::

## Related topics

- [Copying and aliasing](copying-and-aliasing.md)
- [Parameters and arguments](../../operations/functions/parameters-and-arguments.md)
- [Tuples](../collections/tuples.md)
