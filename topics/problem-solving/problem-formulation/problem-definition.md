# Problem definition

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Computational thinking](../../foundations/computational-thinking/computational-thinking.md)

## Overview

A problem definition states what needs to be solved, why, and how we will recognise a satisfactory result.

## Motivation

Without a clear definition, a programmer may solve a related problem rather than the intended one.

## Concept

Frame the problem in terms of purpose, inputs, output, assumptions and success criteria. For a travel estimate, clarify whether waiting time is included, units of time, and whether missing data are permitted. Identify what lies outside scope. Define the task before choosing an implementation.

## Implementation

```python
walking = 8
bus = 20
waiting = 5
print(walking + bus + waiting)
```

Expected output:

```text
33
```

## Examples

A defined task might be 'compute total journey duration in minutes including one walking, one waiting and one bus segment'. The example returns 33. A different definition excluding waiting would return 28.

## Common mistakes

A solution technique is not a problem definition. Avoid using vague terms like 'best route' without a measurable criterion.

## Practice

### Create — Apply the concept

Define the problem of calculating a person's weekly travel spending from daily amounts. What assumptions matter?

:::{admonition} Hint
:class: dropdown
Think about currency, missing days and which expenses are included.
:::

:::{admonition} Solution / self-check
:class: dropdown
Specify seven daily non-negative amounts in the same currency; return their sum; decide how to handle missing days.
:::

## Related topics

- [Inputs and outputs](inputs-and-outputs.md)
- [Requirements and constraints](requirements-and-constraints.md)
