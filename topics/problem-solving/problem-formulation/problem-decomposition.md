# Problem decomposition

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Problem definition](problem-definition.md)

## Overview

Problem decomposition divides a problem into smaller related tasks whose solutions combine into the overall result.

## Motivation

An expenditure summary becomes easier to implement if costs are calculated separately from reporting.

## Concept

Start with the required result and ask what sub-results are needed. Define their contracts and dependencies; solve each at an appropriate granularity and compose them. A top-down plan identifies subtasks before implementing details. The same component may be reusable in another problem.

## Implementation

```python
def trip_cost(distance, rate):
    return distance * rate

def day_cost(first, second, rate):
    return trip_cost(first, rate) + trip_cost(second, rate)

print(day_cost(5, 7, 2))
```

Expected output:

```text
24
```

## Examples

The overall requirement is the total of two trip costs. The smaller rule handles one trip and is reused. A separate display operation reports the result. Test each subproblem before combining.

## Common mistakes

Do not split a problem solely by line count. Components should correspond to meaningful responsibilities with clear inputs and outputs.

## Practice

### Create — Apply the concept

Decompose a weekly household spending summary into subtasks for food, transport and other expenses.

:::{admonition} Hint
:class: dropdown
Consider collecting, validating, computing subtotals and aggregating.
:::

:::{admonition} Solution / self-check
:class: dropdown
Identify sources of costs, compute each category subtotal, sum subtotals, report and verify.
:::

## Related topics

- [Modular programming](../program-design/modular-programming.md)
- [Abstraction and decomposition](../../foundations/computational-thinking/abstraction-and-decomposition.md)
