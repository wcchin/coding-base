# Assignment

*Status: draft — pilot reading, pending review.*

**Prerequisites:** [Variables](../../representation/variables-and-objects/variables.md).

## Overview

Trace assignment and use it to update a program's state.

## Motivation

Programs often need to maintain and update totals or other intermediate values.

## Concept

Python evaluates the expression on the right of `=` before binding the name on the left to the result. Assignment is an action, not a mathematical equality claim.

## Implementation


```python
total = 10
total = total + 5
print(total)
```


## Examples

Calculate household expenditure and update it with a new purchase.
```python
food = 12
travel = 4
total = food + travel
print(total)
total = total + 3
print(total)
```


## Common mistakes

`total = total + 5` is valid if total already exists. `=` is assignment, not the comparison operator `==`. Updating food later does not automatically update total.

## Practice

### Create — Household total

Define food, transport and utilities expenses of 12, 4 and 8 dollars; print their total, then add a new 3-dollar expense and print the updated total.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Define%20expenses%20here%0A
:width: 100%
:title: Create — Household total
:::

:::{admonition} Hint
:class: dropdown
Use named values and update the total.
:::

:::{admonition} Solution / self-check
:class: dropdown
Expected: 24 and 27 on separate lines.
:::

## Related topics

- [Variables](../../representation/variables-and-objects/variables.md)
- [Objects and references](../../representation/variables-and-objects/objects-and-references.md)
