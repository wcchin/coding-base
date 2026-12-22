# Computation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** None.

## Overview

Computation transforms information by applying well-defined operations. A computer can execute those operations automatically, but the instructions and their representation determine the result.

## Motivation

A travel budget, map coordinate transformation and text search look different, yet each involves applying rules to inputs.

## Concept

Separate information from the process applied to it. A computation has a state (the information currently available), operations that change or inspect state, and possibly a result. It may be performed manually or by a machine. A computation does not have to be numerical: comparing labels or forming a sentence also qualifies.

## Implementation

```python
distance = 6
fare = 2 * distance
print(fare)
```

Expected output:

```text
12
```

## Examples

The rule takes a distance in kilometres and a cost of 2 per kilometre. Six kilometres produces twelve dollars. Changing the input changes the result, not the rule.

## Common mistakes

A computer does not infer the intended meaning of a rule; it follows the specified operations.

## Practice

### Predict — Apply the concept

If distance becomes 9, what changes? What remains the same?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=distance%20%3D%209%0Aprint(2%20*%20distance)
:width: 100%
:title: Predict — Computation
:::

:::{admonition} Hint
:class: dropdown
Distinguish the input from the multiplication rule.
:::

:::{admonition} Solution / self-check
:class: dropdown
18; the rule remains multiplication by two.
:::

## Related topics

- [Computational thinking](computational-thinking.md)
- [Input–process–output model](../computing-fundamentals/input-process-output-model.md)
