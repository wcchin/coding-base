# Pseudocode

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Algorithms](algorithms.md)

## Overview

Pseudocode expresses an algorithm using readable, structured notation without committing to a programming language.

## Motivation

It is useful when planning a solution with someone who has not learned the same programming syntax.

## Concept

Write one clear operation per line. Use explicit input/output, indentation, meaningful names and unambiguous conditions. Pseudocode does not have a universal syntax; the important requirement is that another reader can follow the logic. For example:

```text
READ distance_km
SET cost TO 2 * distance_km
DISPLAY cost
```

## Implementation

```python
distance_km = 7
cost = 2 * distance_km
print(cost)
```

Expected output:

```text
14
```

## Examples

This Python program implements the pseudocode with a fixed input for demonstration. If the requirement changes to a base charge of 3, insert that term in the calculation before translating it.

## Common mistakes

Avoid vague steps such as 'calculate the answer'. State what is calculated. Do not try to run pseudocode as Python.

## Practice

### Create — Apply the concept

Write pseudocode to calculate the remaining balance after paying two expenses. Test with a balance of 20 and expenses of 6 and 4.

:::{admonition} Hint
:class: dropdown
Identify the inputs, operation and output.
:::

:::{admonition} Solution / self-check
:class: dropdown
Read balance and both expenses, subtract both from balance, display the remainder (10).
:::

## Related topics

- [Input–process–output model](../computing-fundamentals/input-process-output-model.md)
- [Program development process](../../problem-solving/program-design/program-development-process.md)
