# Documentation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](../../operations/functions/functions.md), [Code readability](code-readability.md).

## Overview

Documentation records the purpose, interfaces, assumptions and usage of a program. It helps other people understand, use and maintain the code correctly.

## Motivation

A function can be syntactically correct but difficult to use if its caller does not know the units of its inputs or whether it changes a passed list.

## Concept

Use meaningful names and readable code first. Comments explain decisions, assumptions or surprising implementation details; avoid repeating obvious syntax. A docstring is a string literal at the beginning of a module, class or function body that documents it and is available through tools such as help. Include the purpose, expected parameters and return value, units, relevant preconditions and side effects. A project README can explain setup, execution, inputs and examples. Update documentation whenever behaviour changes.

## Implementation

```python
def minutes_to_hours(minutes):
    """Return duration in hours from a non-negative duration in minutes."""
    return minutes / 60

print(minutes_to_hours(90))
print(minutes_to_hours.__doc__)
```

Expected output:

```text
1.5
Return duration in hours from a non-negative duration in minutes.
```

## Examples

The docstring communicates the units and the input contract. It does not enforce non-negativity: callers must honour the contract, or the function must explicitly validate it if validation is required. A small example in a README can help demonstrate correct usage. Tests complement documentation by providing executable checks of examples and boundaries.

## Common mistakes

A docstring is not a validation mechanism. Avoid documenting obsolete behaviour or claiming a function is non-mutating if it changes a shared object.

## Practice

### Create — Apply the concept

Write a clear docstring for a function that computes the mean of a non-empty list of temperatures measured in Celsius without modifying the list.

:::{admonition} Hint
:class: dropdown
Specify the expected input, return units and mutation behaviour.
:::

:::{admonition} Solution / self-check
:class: dropdown
Example: Return the arithmetic mean in degrees Celsius of a non-empty sequence of finite numeric readings; do not modify the input.
:::

## Related topics

- [Preconditions and postconditions](preconditions-and-postconditions.md)
- [Modular programming](modular-programming.md)
- [Test cases](../testing-and-debugging/test-cases.md)
