# While loops

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Conditional statements](conditional-statements.md), [Assignment](../expressions-and-statements/assignment.md)

## Overview

A while loop repeats a block while its condition is truthy. It is particularly useful when the number of iterations depends on evolving program state.

## Motivation

To determine how many days it takes to reach a savings goal, the number of repetitions depends on the current balance.

## Concept

Python tests the condition before every iteration. If false initially, the body executes zero times. The body must make progress toward the exit condition when termination is intended. A guard determines whether another iteration is needed; loop state records progress.

## Implementation

```python
balance = 0
days = 0
while balance < 10:
    balance += 3
    days += 1
print(days, balance)
```

Expected output:

```text
4 12
```

## Examples

| Before condition | balance | days |
|---|---:|---:|
| Start | 0 | 0 |
| After one iteration | 3 | 1 |
| After two | 6 | 2 |
| After three | 9 | 3 |
| After four | 12 | 4 |

At 12, the condition becomes false. The target need not be reached exactly.

## Common mistakes

A missing state update may cause a nonterminating loop. Using != instead of < here could fail to stop when the balance jumps over the goal.

## Practice

### Modify — Apply the concept

Find how many deposits of 4 are needed to reach at least 15.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=balance%20%3D%200%0Adays%20%3D%200%0Awhile%20balance%20%3C%2010%3A%0A%20%20%20%20balance%20%2B%3D%203%0A%20%20%20%20days%20%2B%3D%201%0Aprint(days%2C%20balance)
:width: 100%
:title: Modify — While loops
:::

:::{admonition} Hint
:class: dropdown
Change both target and increment; stop at or above the target.
:::

:::{admonition} Solution / self-check
:class: dropdown
4 16.
:::

## Related topics

- [For loops](for-loops.md)
- [Loop invariants](../../problem-solving/algorithms/loop-invariants.md)
- [Counting](../../problem-solving/programming-patterns/counting.md)
