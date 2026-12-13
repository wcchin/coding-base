# For loops

*Status: planned — content not yet developed.*

**Prerequisites:** To be identified.

## Overview

TODO: Define the topic.

## Motivation

TODO: Explain its purpose and relevance.

## Concept

TODO: Explain underlying principles and mental models.

## Implementation

TODO: Show Python syntax or omit when not applicable.

## Examples

TODO: Add basic and applied worked examples.

## Common mistakes

TODO: Explain common misconceptions and errors.

## Practice

### Predict — Trace a loop

Predict the output before running.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=for%20i%20in%20range(3)%3A%0A%20%20%20%20print(i%20%2B%201)
:width: 100%
:title: Predict — Trace a loop
:::

:::{admonition} Hint
:class: dropdown
range(3) starts at zero.
:::

:::{admonition} Solution / self-check
:class: dropdown
Output: 1, 2, 3 on separate lines.
:::

### Modify — Odd numbers

Change the program to print 1, 3, 5, 7, 9.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=for%20i%20in%20range(5)%3A%0A%20%20%20%20print(i%20*%202)
:width: 100%
:title: Modify — Odd numbers
:::

:::{admonition} Hint
:class: dropdown
Add one to each even number.
:::

:::{admonition} Solution / self-check
:class: dropdown
Use `print(i * 2 + 1)`.
:::

### Create — Total from 1 to 100

Write a loop that calculates and prints the sum from 1 to 100 inclusive.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Write%20your%20code%20here%0A
:width: 100%
:title: Create — Total from 1 to 100
:::

:::{admonition} Hint
:class: dropdown
Start with total = 0; range stops before its upper bound.
:::

:::{admonition} Solution / self-check
:class: dropdown
Expected output: 5050. Use `range(1, 101)` and add each number to total.
:::

## Related topics

TODO: Add links to prerequisites, complementary topics and next steps.
