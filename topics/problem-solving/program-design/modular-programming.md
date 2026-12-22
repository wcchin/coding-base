# Modular programming

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](../../operations/functions/functions.md), [Problem decomposition](../problem-formulation/problem-decomposition.md)

## Overview

Modular programming divides a program into small, purposeful components with clear interfaces.

## Motivation

A journey-cost calculation may involve separate rules for travel and parking. Isolating them allows changes without rewriting the entire program.

## Concept

Identify subtasks with coherent responsibilities. Define each function's inputs, output and assumptions. Compose functions through their interfaces. Keep calculation separate from input/output when possible so calculations can be reused and tested. Modules (Python files) can organise related functions further, but good modularity begins at function level.

## Implementation

```python
def travel_cost(km, rate):
    return km * rate

def total_cost(km, rate, parking):
    return travel_cost(km, rate) + parking

print(total_cost(5, 2, 3))
```

Expected output:

```text
13
```

## Examples

travel_cost is independently testable. total_cost uses its return value, so a change in travel pricing can be handled in the relevant function. Inputs are explicit and no global cost is needed.

## Common mistakes

Avoid over-decomposition into trivial fragments or functions that depend on hidden globals. A good interface specifies behaviour.

## Practice

### Create — Apply the concept

Define a rectangle_area function and a total_area function that returns the sum of two rectangle areas.

:::{admonition} Hint
:class: dropdown
Reuse rectangle_area rather than repeating the multiplication inside total_area.
:::

:::{admonition} Solution / self-check
:class: dropdown
For 2×3 and 4×5 the result is 26; test the area function separately.
:::

## Related topics

- [Abstraction and decomposition](../../foundations/computational-thinking/abstraction-and-decomposition.md)
- [Preconditions and postconditions](preconditions-and-postconditions.md)
- [Modules and imports](../../operations/functions/modules-and-imports.md)
