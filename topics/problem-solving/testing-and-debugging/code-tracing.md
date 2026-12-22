# Code tracing

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Variables](../../representation/variables-and-objects/variables.md), [Assignment](../../operations/expressions-and-statements/assignment.md)

## Overview

Code tracing follows execution step by step to record program state and output. It is a reasoning tool independent of running code.

## Motivation

Tracing helps identify precisely when a value differs from expectation.

## Concept

Record the initial state, execute each statement conceptually, update affected names and record output only when it occurs. For branches follow the chosen path; for loops add a row per iteration. When objects are mutable, record identity and contents separately. A trace table is a model rather than a dump of machine memory.

## Implementation

```python
a = 2
b = a + 4
a = b - 1
print(a, b)
```

Expected output:

```text
5 6
```

## Examples

| Statement | a | b | Output |
|---|---:|---:|---|
| a = 2 | 2 | — | — |
| b = a + 4 | 2 | 6 | — |
| a = b - 1 | 5 | 6 | — |
| print(a, b) | 5 | 6 | 5 6 |

b retains its computed result even though a changes.

## Common mistakes

Do not write future values in earlier rows or assume all statements execute together.

## Practice

### Predict — Apply the concept

Trace before running; list both bindings after each line.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=x%20%3D%203%0Ay%20%3D%20x%20*%202%0Ax%20%3D%20y%20%2B%201%0Aprint(x%2C%20y)
:width: 100%
:title: Predict — Code tracing
:::

:::{admonition} Hint
:class: dropdown
Update only the target of the current assignment.
:::

:::{admonition} Solution / self-check
:class: dropdown
7 6; x progresses 3 to 7; y becomes 6.
:::

## Related topics

- [Program execution](../../foundations/computing-fundamentals/program-execution.md)
- [Debugging](debugging.md)
