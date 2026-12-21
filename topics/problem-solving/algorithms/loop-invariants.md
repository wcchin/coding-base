# Loop invariants

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [For loops](../../operations/control-flow/for-loops.md), [Accumulation](../programming-patterns/accumulation.md), [Code tracing](../testing-and-debugging/code-tracing.md)

## Overview

A loop invariant is a statement about program state that remains true at a chosen boundary of every iteration. It helps us reason about correctness rather than rely only on particular test results.

## Motivation

A loop may produce the right answer on a few inputs while failing on others. An invariant links the work already performed to the intended result.

## Concept

Describe the state before an iteration, show that it is true initially and explain why executing the body preserves it. When the loop ends, combine the invariant with the termination condition to justify the result. For a while loop, also show that progress leads to termination; an invariant alone does not guarantee that the loop stops.

## Implementation

```python
rainfall = [2, 8, 0, 5]
total = 0
for amount in rainfall:
    total += amount
print(total)  # 15
```

## Examples

Before each iteration, total equals the sum of all rainfall measurements processed so far. Initially no measurements have been processed and the sum is zero. Adding the next measurement preserves the statement. After the last measurement, total is the sum of the whole list. For an empty list, the loop runs zero times and the result remains zero.

| Measurements processed | Total |
|---:|---:|
| 0 | 0 |
| 1 | 2 |
| 2 | 10 |
| 3 | 10 |
| 4 | 15 |

## Common mistakes

An invariant need not say that a variable stays constant. The value of total changes, but its relationship to the processed portion stays true. A statement about the final result alone may not hold during intermediate iterations.

## Practice

- Predict: state an invariant for a loop that counts positive values.
- Modify: track both the sum and count of positive values. Explain both relationships at the start and end of each iteration.
- Create: compute the largest value of a non-empty list, and explain why your result is correct. What should happen for empty input?

## Related topics

[Preconditions and postconditions](../program-design/preconditions-and-postconditions.md), [Basic sorting](basic-sorting.md), [Binary search](binary-search.md).
