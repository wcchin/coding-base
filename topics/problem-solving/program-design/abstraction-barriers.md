# Abstraction barriers

*Status: draft — reference reading, pending editorial review.*

**Prerequisites:** [Functions](../../operations/functions/functions.md) and [Tuples](../../representation/collections/tuples.md).

## Overview

An abstraction barrier separates an interface from the implementation details behind it.

## Motivation

Make it possible to change a representation or implementation without rewriting clients that follow the interface.

## Concept

An interface states how to construct or operate on a value, and what results to expect. An abstraction barrier is respected when clients use these operations instead of depending on representation details. Python functions can express this design without requiring language-enforced privacy.

## Implementation

```python
def make_point(x, y):
    return (x, y)

def get_x(point):
    return point[0]

def get_y(point):
    return point[1]

p = make_point(3, 4)
print(get_x(p), get_y(p))
```

## Examples

The point implementation could change to a dictionary with keys `x` and `y`; update the constructor and accessors together. Client calls remain unchanged.

## Common mistakes

Accessing `p[0]` directly in client code breaks the barrier. Naming an accessor is not enough unless its contract stays consistent and clients use it.

## Practice

Predict the output. Modify all three interface functions to use dictionaries. Create a client function for moving a point that uses the constructor and accessors only.

:::{admonition} Hint
:class: dropdown
The client should call only the public constructor and accessors. Change the representation inside those operations, not the client.
:::

:::{admonition} Solution / self-check
:class: dropdown
Self-check: `3 4`; return `{'x': x, 'y': y}`, read keys in accessors; call `make_point(get_x(p) + dx, get_y(p) + dy)`.
:::

## Related topics

[Abstract data types](../../representation/collections/abstract-data-types.md), [Multiple representations](../../representation/multiple-representations.md), [Modular programming](modular-programming.md).
