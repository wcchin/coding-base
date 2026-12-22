# Higher-order functions

*Status: draft — reference reading, pending editorial review.*

**Prerequisites:** [Functions](functions.md) and [Lists](../../representation/collections/lists.md).

## Overview

A higher-order function accepts a function as an argument or returns a function.

## Motivation

Express a reusable operation while allowing the caller to specify how individual values are treated.

## Concept

Functions are values in Python. `map` applies a function to each input item; `filter` retains items whose predicate evaluates as true. Both return iterators in Python 3, so use `list` when a concrete list is needed. `lambda` creates a function from a single expression.

## Implementation

```python
def double(x):
    return x * 2

values = [1, 2, 3, 4]
print(list(map(double, values)))
print(list(filter(lambda x: x % 2 == 0, values)))
```

## Examples

The same transformations can be implemented with ordinary loops. Prefer the clearer form for the reader; higher-order functions are not required for every collection operation.

## Common mistakes

Pass `double`, not `double()`, when a function is expected. An iterator can be exhausted by consuming it. Avoid unnecessarily complex lambda expressions.

## Practice

Predict the two output lists. Modify the predicate to retain odd values. Create a function that accepts a transformation and applies it to every item using a loop.

:::{admonition} Hint
:class: dropdown
Pass the function object rather than calling it. The predicate should return a truthy result for items you want to retain.
:::

:::{admonition} Solution / self-check
:class: dropdown
Self-check: `[2, 4, 6, 8]` and `[2, 4]`; predicate `x % 2 != 0`; call the supplied function with each item.
:::

## Related topics

[Functions](functions.md), [Parameters and arguments](parameters-and-arguments.md), [Sequence processing](../data-manipulation/sequence-processing.md).
