# Sequence processing

*Status: draft — reference reading, pending editorial review.*

**Prerequisites:** [Sequences](../../representation/collections/sequences.md) and [For loops](../control-flow/for-loops.md).

## Overview

Sequence processing applies operations across ordered values, such as transforming, filtering, aggregating or combining them.

## Motivation

Use shared problem-solving patterns for text, measurements and other ordered data.

## Concept

Processing may retain the order, reduce many values to a single summary, or generate a new sequence. An inductively defined sequence uses initial values and a rule to generate subsequent values. A stream can provide items incrementally; introductory examples can process a finite list of readings first.

## Implementation

```python
readings = [20, 22, 25, 21]
changes = []
for i in range(1, len(readings)):
    changes.append(readings[i] - readings[i - 1])
print(changes)
```

## Examples

The differences between successive measurements are a simple signal-processing example. A running total or moving window uses earlier values to produce summaries. An empty or one-item input has no adjacent differences.

## Common mistakes

A pairwise difference sequence is one element shorter than its nonempty input. Define empty-input behavior and distinguish a transformation from an aggregation.

## Practice

Predict the changes. Modify the code to compute absolute differences. Create a program that generates the first five terms of a sequence starting at 2 and doubling each step.

:::{admonition} Solution / self-check
:class: dropdown
Self-check: `[2, 3, -4]`; use `abs`; `[2, 4, 8, 16, 32]`.
:::

## Related topics

[Sequences](../../representation/collections/sequences.md), [Accumulation](../../problem-solving/programming-patterns/accumulation.md), [Transformation](../../problem-solving/programming-patterns/transformation.md), [Higher-order functions](../functions/higher-order-functions.md).
