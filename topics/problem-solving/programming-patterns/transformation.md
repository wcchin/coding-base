# Transformation

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [For loops](../../operations/control-flow/for-loops.md), [Lists](../../representation/collections/lists.md), [Functions](../../operations/functions/functions.md).

## Overview

Transformation applies a rule to input values to produce corresponding output values. In a one-to-one transformation, each input item produces one output item.

## Motivation

Raw measurements often need unit conversion, label normalisation or another conversion before they can be compared.

## Concept

Choose the rule and clarify input/output types and units. For each input item, compute its transformed value and append it to a new collection. A one-to-one transformation preserves length and order unless the stated rule requires otherwise. It can be combined with filtering; specify the order because filtering before or after a conversion may produce different results. A transformation is distinct from aggregation, which combines many items into a summary.

## Implementation

```python
metres = [250, 1000, 1750]
kilometres = []
for distance in metres:
    kilometres.append(distance / 1000)
print(kilometres)
print(metres)
```

Expected output:

```text
[0.25, 1.0, 1.75]
[250, 1000, 1750]
```

## Examples

Each input produces exactly one converted measurement. Mapping the result to a separate list preserves the original observations. A similar rule could standardise labels with strip and lower. Choose rules that retain the distinctions required by the task; normalising text may merge labels that were once distinct.

## Common mistakes

Do not confuse transformed values with original units or assume all transformations are reversible. A new outer list may still share nested mutable items if the transformation retains them.

## Practice

### Create — Apply the concept

Convert the readings [0, 10, 20] degrees Celsius to Fahrenheit. Use a loop and retain the original list.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=celsius%20%3D%20%5B0%2C%2010%2C%2020%5D%0Afahrenheit%20%3D%20%5B%5D%0A%23%20Convert%20each%20value%20using%20f%20%3D%20c%20*%209%20%2F%205%20%2B%2032%0Aprint(fahrenheit)
:width: 100%
:title: Create — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Append the computed result once for every input value.
:::

:::{admonition} Solution / self-check
:class: dropdown
[32.0, 50.0, 68.0].
:::

### Predict — Preserve length

What happens to the output length when doubling each item in [0, 1, 1, 2]?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=values%20%3D%20%5B0%2C%201%2C%201%2C%202%5D%0Aresult%20%3D%20%5B%5D%0Afor%20value%20in%20values%3A%0A%20%20%20%20result.append(2%20*%20value)%0Aprint(result)
:width: 100%
:title: Predict — Preserve length
:::

:::{admonition} Hint
:class: dropdown
Each input has exactly one result.
:::

:::{admonition} Solution / self-check
:class: dropdown
[0, 2, 2, 4]; length remains four.
:::

### Modify — Standardise labels

Convert labels to lowercase and remove surrounding spaces.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=labels%20%3D%20%5B%22%20Park%20%22%2C%20%22CLINIC%22%2C%20%22%20library%22%5D%0Aresult%20%3D%20%5B%5D%0A%23%20Transform%20each%20item%0Aprint(result)
:width: 100%
:title: Modify — Standardise labels
:::

:::{admonition} Hint
:class: dropdown
Chain strip() and lower().
:::

:::{admonition} Solution / self-check
:class: dropdown
['park', 'clinic', 'library'].
:::

## Related topics

- [Filtering](filtering.md)
- [Sequence processing](../../operations/data-manipulation/sequence-processing.md)
- [Higher-order functions](../../operations/functions/higher-order-functions.md)
