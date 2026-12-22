# Abstraction and decomposition

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Computational thinking](computational-thinking.md)

## Overview

Abstraction keeps relevant details while hiding irrelevant ones; decomposition breaks a complex task into manageable parts.

## Motivation

A journey model needs times and costs but may not need vehicle colour. Estimating its cost can be split into subproblems.

## Concept

Abstraction selects features appropriate to a purpose, and may hide implementation details behind a stable interface. Decomposition defines smaller responsibilities and how their outputs combine. These are related but distinct: choosing distance and rate is abstraction; splitting fare calculation and reporting is decomposition. Revisit choices if essential information was omitted.

## Implementation

```python
def journey_cost(distance, rate, fixed_fee):
    return distance * rate + fixed_fee

print(journey_cost(7, 2, 3))
```

Expected output:

```text
17
```

## Examples

The function abstracts travel pricing into a few inputs. A larger program could separate distance estimation, fare calculation and display. Different users of the pricing rule do not need to know its internals.

## Common mistakes

Do not remove an essential detail in the name of abstraction. Too many tiny components can obscure a simple computation.

## Practice

### Create — Apply the concept

Model a monthly travel budget: identify relevant attributes, then divide the solution into subtasks.

:::{admonition} Hint
:class: dropdown
Think about daily cost, number of travel days and aggregation.
:::

:::{admonition} Solution / self-check
:class: dropdown
Choose cost per day and travel-day count; obtain/validate inputs, compute product, report total.
:::

## Related topics

- [Problem decomposition](../../problem-solving/problem-formulation/problem-decomposition.md)
- [Abstraction barriers](../../problem-solving/program-design/abstraction-barriers.md)
- [Modular programming](../../problem-solving/program-design/modular-programming.md)
