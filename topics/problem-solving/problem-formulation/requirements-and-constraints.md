# Requirements and constraints

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Problem definition](problem-definition.md)

## Overview

Requirements describe what a solution must accomplish; constraints limit valid inputs or permissible solutions.

## Motivation

A transport calculator may need exact whole-trip counts and non-negative fares rather than unrestricted real numbers.

## Concept

Separate required behaviour from assumptions and implementation limits. A precondition restricts allowable inputs; an output requirement says what must result. Some constraints concern resources or precision. State how invalid data are handled: rejection, correction or another explicitly defined result.

## Implementation

```python
passengers = 14
capacity = 4
vehicles = (passengers + capacity - 1) // capacity
print(vehicles)
```

Expected output:

```text
4
```

## Examples

For a non-negative integer passenger count and positive integer capacity, the rule computes the smallest number of vehicles that can carry everyone. Zero passengers needs zero vehicles. Capacity zero is invalid.

## Common mistakes

Do not silently add assumptions to a requirement. 'At most 4 passengers' means capacity is an upper bound, not that every vehicle must be full.

## Practice

### Predict — Apply the concept

For 12 passengers and capacity 4, should three or four vehicles be required? What about 0 passengers?

:::{admonition} Hint
:class: dropdown
Think about exact multiples and empty demand.
:::

:::{admonition} Solution / self-check
:class: dropdown
3 and 0 respectively.
:::

## Related topics

- [Preconditions and postconditions](../program-design/preconditions-and-postconditions.md)
- [Edge cases](../testing-and-debugging/edge-cases.md)
