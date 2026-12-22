# Input–process–output model

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Computation](../computational-thinking/computation.md)

## Overview

The input–process–output model describes a computation in terms of information entering it, operations applied and results produced.

## Motivation

It is useful for determining what a program needs before deciding how to implement it.

## Concept

Inputs may be supplied by users, files, devices or previous computations. Processing includes arithmetic, comparisons and transformations. Output can be a returned value, printed message or saved file. A result may become input to another process.

| Input | Process | Output |
|---|---|---|
| Distance in km | Multiply by fare per km | Cost in dollars |
| Duration in minutes | Divide by 60 | Duration in hours |

## Implementation

```python
minutes = 90
hours = minutes / 60
print(hours)
```

Expected output:

```text
1.5
```

## Examples

The input is 90 minutes, the rule divides by 60, and output is 1.5 hours. Units are part of the meaning of each number.

## Common mistakes

Printing is one form of output, not the only one. A program might calculate a value without displaying it.

## Practice

### Create — Apply the concept

Specify the inputs, process and output for converting hours and minutes into total minutes.

:::{admonition} Hint
:class: dropdown
A duration in hours has to be converted before adding minutes.
:::

:::{admonition} Solution / self-check
:class: dropdown
Input h and m; compute 60*h+m; output a count of minutes.
:::

## Related topics

- [Inputs and outputs](../../problem-solving/problem-formulation/inputs-and-outputs.md)
- [Problem definition](../../problem-solving/problem-formulation/problem-definition.md)
