# Conditional statements

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Comparison operations](../expressions-and-statements/comparison-operations.md), [Boolean values](../../representation/values-and-data-types/boolean-values.md)

## Overview

Conditional statements choose which block of code executes according to a condition. They express decisions rather than unconditional sequences.

## Motivation

A weather alert depends on whether a measurement reaches a threshold. Not every observation needs the same action.

## Concept

An if statement evaluates its condition; if true, its indented suite executes. An optional elif is checked only if earlier conditions in that chain were false. The optional else handles all remaining cases. Only one suite in an if/elif/else chain runs. Separate if statements differ because each condition is tested independently.

| Condition | Action |
|---|---|
| rainfall >= 20 | Heavy rain |
| otherwise rainfall >= 1 | Rain |
| neither | Dry |

## Implementation

```python
rainfall = 20
if rainfall >= 20:
    print("Heavy rain")
elif rainfall >= 1:
    print("Rain")
else:
    print("Dry")
```

Expected output:

```text
Heavy rain
```

## Examples

Check the largest threshold first. If the first condition is satisfied, elif and else are skipped. For rainfall 10, the first condition is false and the second true. For zero, both are false.

## Common mistakes

Incorrect ordering can make branches unreachable. Using > instead of >= can mishandle a threshold. Align indentation for the branches.

## Practice

### Modify — Apply the concept

Change the rainfall program so it classifies 19 as Rain and 20 as Heavy rain; test 0, 19 and 20.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=rainfall%20%3D%2019%0Aif%20rainfall%20%3E%3D%2020%3A%0A%20%20%20%20print(%22Heavy%20rain%22)%0Aelif%20rainfall%20%3E%3D%201%3A%0A%20%20%20%20print(%22Rain%22)%0Aelse%3A%0A%20%20%20%20print(%22Dry%22)
:width: 100%
:title: Modify — Conditional statements
:::

:::{admonition} Hint
:class: dropdown
Check each boundary, not just a typical value.
:::

:::{admonition} Solution / self-check
:class: dropdown
0 gives Dry, 19 gives Rain, 20 gives Heavy rain.
:::

## Related topics

- [Logical operations](../expressions-and-statements/logical-operations.md)
- [Nested control structures](nested-control-structures.md)
- [Edge cases](../../problem-solving/testing-and-debugging/edge-cases.md)
