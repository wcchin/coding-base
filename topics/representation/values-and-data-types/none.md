# None

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Values and literals](values-and-literals.md), [Variables](../variables-and-objects/variables.md).

## Overview

None is a special Python object representing the absence of a meaningful value in a particular context. Its type is NoneType.

## Motivation

Some computations cannot produce a result, or a function may perform an action without returning a value for its caller to use.

## Concept

Use the literal `None` for an explicitly absent value. Test identity using `value is None` or `value is not None`. None is distinct from zero, False and an empty string, even though all are falsey. A function that falls off the end or executes a bare return returns None. Many in-place methods, including list.append, also return None; they modify an object instead of returning a changed collection. Different interfaces may use different missing-value conventions, so document the chosen one.

## Implementation

```python
reading = None
print(reading is None)
reading = 0
print(reading is None)
print(bool(reading), bool(None))
```

Expected output:

```text
True
False
False False
```

## Examples

For a rainfall observation, zero millimetres is a valid reading. None can represent missing data if the contract permits it. Checking `if not reading` would treat both zero and None alike; checking identity preserves the distinction. In a search interface, None may mean that no matching result was found.

## Common mistakes

None is not the string "None", the integer 0, or an undefined name. Do not assume every falsey value represents missing data.

## Practice

### Predict — Apply the concept

What do the following two comparisons show?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=value%20%3D%200%0Aprint(value%20is%20None)%0Aprint(None%20is%20None)
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Identity with None distinguishes absence from zero.
:::

:::{admonition} Solution / self-check
:class: dropdown
False and True.
:::

## Related topics

- [Boolean values](boolean-values.md)
- [Return values](../../operations/functions/return-values.md)
- [Validation](../../problem-solving/programming-patterns/validation.md)
