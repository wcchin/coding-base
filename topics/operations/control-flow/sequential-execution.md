# Sequential execution

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Program execution](../../foundations/computing-fundamentals/program-execution.md)

## Overview

Sequential execution means statements are executed in their prescribed order unless a control-flow construct changes the next step.

## Motivation

Order matters when later operations depend on earlier assignments.

## Concept

Each statement reads the state available at execution time. The next statement sees updates made previously. Reordering independent statements may be harmless, but reordering dependent statements changes behavior. Function calls and branches can temporarily transfer control elsewhere; ordinary execution resumes according to their semantics.

## Implementation

```python
balance = 20
balance = balance - 6
balance = balance * 2
print(balance)
```

Expected output:

```text
28
```

## Examples

Subtracting six before doubling yields 28. Doubling the original 20 before subtracting six yields 34. The same operations produce distinct results due to dependencies.

## Common mistakes

Do not treat assignment as a timeless equation or assume a variable is recomputed automatically.

## Practice

### Predict — Apply the concept

Swap the two updates and predict the resulting balance.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=balance%20%3D%2020%0Abalance%20%3D%20balance%20*%202%0Abalance%20%3D%20balance%20-%206%0Aprint(balance)
:width: 100%
:title: Predict — Sequential execution
:::

:::{admonition} Hint
:class: dropdown
Trace the current balance after each operation.
:::

:::{admonition} Solution / self-check
:class: dropdown
34.
:::

## Related topics

- [Assignment](../expressions-and-statements/assignment.md)
- [Code tracing](../../problem-solving/testing-and-debugging/code-tracing.md)
- [Conditional statements](conditional-statements.md)
