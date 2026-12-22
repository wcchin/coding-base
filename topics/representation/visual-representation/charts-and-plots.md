# Charts and plots

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Tables](tables.md), [Lists](../collections/lists.md).

## Overview

A chart or plot encodes data using graphical marks and spatial position. The choice should reflect what the reader needs to compare or understand.

## Motivation

A table provides precise values, but a visual representation can reveal a pattern or change more quickly. Visualisation is also a way to check the results of a computation.

## Concept

Use a bar chart to compare categories, a line plot for a meaningful ordered progression, and a scatter plot to examine the relationship between two numeric variables. Assign values to visual channels consistently: position or bar length usually supports accurate comparisons. Label axes, units and categories; use a zero baseline for ordinary bar charts and avoid visual distortions. Missing data should not be silently represented as zero. The example uses text bars so it runs without external plotting packages; one block represents one unit. A graphical library can later render the same data with axes and labels.

## Implementation

```python
counts = {"Park": 4, "Clinic": 2, "Library": 6}
for name, count in counts.items():
    print(f"{name:8} | " + "#" * count)
```

Expected output:

```text
Park     | ####
Clinic   | ##
Library  | ######
```

## Examples

The data are counts of sites by category, so bars permit direct comparison. Library has the largest count, while Clinic has the smallest. If the numbers were measurements over consecutive days, a line plot might be more appropriate.

![Horizontal bar chart showing Park 4, Clinic 2 and Library 6, all on a common zero-based count scale.](../../../assets/diagrams/category-counts-chart.svg)

## Common mistakes

Do not use an arbitrary truncated baseline for bars, label a count as a percentage, or join unrelated categories with a line as if the order were continuous. A chart is not evidence of causation.

## Practice

### Modify — Apply the concept

Add a School category with count 3. Which chart would you choose to show temperatures recorded each hour?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=counts%20%3D%20%7B%22Park%22%3A%204%2C%20%22Clinic%22%3A%202%2C%20%22Library%22%3A%206%7D%0A%23%20Add%20School%20with%20count%203%0Afor%20name%2C%20count%20in%20counts.items()%3A%0A%20%20%20%20print(f%22%7Bname%3A8%7D%20%7C%20%22%20%2B%20%22%23%22%20*%20count)
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Add a new key to the dictionary. Hourly time order is meaningful.
:::

:::{admonition} Solution / self-check
:class: dropdown
School displays three blocks; a line plot can show the progression of hourly temperatures.
:::

## Related topics

- [Tables](tables.md)
- [Multiple representations](../multiple-representations.md)
- [Frequency counting](../../problem-solving/programming-patterns/frequency-counting.md)
