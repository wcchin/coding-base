# Counting

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [For loops](../../operations/control-flow/for-loops.md), [Conditional statements](../../operations/control-flow/conditional-statements.md)

## Overview

Counting is a programming pattern that increments a counter for each event satisfying a criterion.

## Motivation

Counting days above a temperature threshold or occurrences of a character is a common data task.

## Concept

Start a counter at zero for an empty processed portion. Iterate through the observations, test the criterion and increment by one for each match. The counter measures number of events, not their magnitudes. The invariant after processing k items is that the counter equals the number of matches among those k items.

## Implementation

```python
temps = [27, 31, 30, 28, 33]
count = 0
for value in temps:
    if value >= 30:
        count += 1
print(count)
```

Expected output:

```text
3
```

## Examples

The matching temperatures are 31, 30 and 33. Use >= to include exactly 30. Empty input returns zero because the body is never executed.

## Common mistakes

Adding value rather than one computes a total rather than a count. Initialising the counter inside the loop forgets earlier matches.

## Practice

### Modify — Apply the concept

Count how many readings are strictly greater than 30.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=temps%20%3D%20%5B27%2C%2031%2C%2030%2C%2028%2C%2033%5D%0Acount%20%3D%200%0Afor%20value%20in%20temps%3A%0A%20%20%20%20if%20value%20%3E%3D%2030%3A%0A%20%20%20%20%20%20%20%20count%20%2B%3D%201%0Aprint(count)
:width: 100%
:title: Modify — Counting
:::

:::{admonition} Hint
:class: dropdown
Use a strict comparison.
:::

:::{admonition} Solution / self-check
:class: dropdown
2.
:::

## Related topics

- [Accumulation](accumulation.md)
- [Loop invariants](../algorithms/loop-invariants.md)
