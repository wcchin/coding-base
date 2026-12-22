# Accumulation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [For loops](../../operations/control-flow/for-loops.md), [Arithmetic operations](../../operations/expressions-and-statements/arithmetic-operations.md)

## Overview

Accumulation builds a result incrementally by combining the result so far with the next input.

## Motivation

The total distance travelled across a sequence of trips can be computed by processing one trip at a time.

## Concept

Initialize an accumulator to the operation's identity where appropriate: zero for addition, one for multiplication, empty string for concatenation. For every item update it by combining the prior accumulator with the item. The invariant describes the partial result; the final result is obtained when all input is processed. Some accumulators, such as a running minimum, need a special starting value and an explicit empty-input contract.

## Implementation

```python
distances = [2, 4, 1]
total = 0
for km in distances:
    total += km
print(total)
```

Expected output:

```text
7
```

## Examples

| Processed km | total |
|---|---:|
| none | 0 |
| 2 | 2 |
| 2, 4 | 6 |
| 2, 4, 1 | 7 |

The total equals the sum of the processed values after each iteration. Empty input yields zero.

## Common mistakes

Do not reset the accumulator in the loop. If calculating a mean, count the observations and divide only after accumulating; decide what empty input means.

## Practice

### Modify — Apply the concept

Calculate the product of 2, 4 and 3 using an accumulator.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=values%20%3D%20%5B2%2C%204%2C%203%5D%0Aproduct%20%3D%200%0Afor%20value%20in%20values%3A%0A%20%20%20%20product%20*%3D%20value%0Aprint(product)
:width: 100%
:title: Modify — Accumulation
:::

:::{admonition} Hint
:class: dropdown
Which initial value leaves multiplication unchanged?
:::

:::{admonition} Solution / self-check
:class: dropdown
Initialize product to 1. The result is 24.
:::

## Related topics

- [Counting](counting.md)
- [Loop invariants](../algorithms/loop-invariants.md)
- [While loops](../../operations/control-flow/while-loops.md)
