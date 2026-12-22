# Break and continue

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [For loops](for-loops.md), [While loops](while-loops.md)

## Overview

break exits the nearest enclosing loop; continue skips remaining statements in the current iteration and proceeds to the next loop check or item.

## Motivation

They express early termination and skipping unneeded records.

## Concept

In a for loop, continue advances to the next item. In a while loop it returns to condition evaluation, so progress updates must not be skipped inadvertently. break leaves the innermost loop, not all enclosing loops or the function itself. Prefer simple loop conditions if they express the same logic clearly.

## Implementation

```python
for n in range(6):
    if n == 4:
        break
    if n % 2 == 0:
        continue
    print(n)
```

Expected output:

```text
1
3
```

## Examples

Zero and two are skipped; one and three are printed; four causes exit before printing. Five is never visited. The order of the two tests matters here.

## Common mistakes

Do not confuse continue with break. In a while loop, continuing before updating the control variable can prevent termination.

## Practice

### Predict — Apply the concept

What will be printed if break is replaced by continue?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=for%20n%20in%20range(6)%3A%0A%20%20%20%20if%20n%20%3D%3D%204%3A%0A%20%20%20%20%20%20%20%20break%0A%20%20%20%20if%20n%20%25%202%20%3D%3D%200%3A%0A%20%20%20%20%20%20%20%20continue%0A%20%20%20%20print(n)
:width: 100%
:title: Predict — Break and continue
:::

:::{admonition} Hint
:class: dropdown
Skipping four would allow the loop to reach five.
:::

:::{admonition} Solution / self-check
:class: dropdown
With continue instead of break: 1, 3, 5.
:::

## Related topics

- [Conditional statements](conditional-statements.md)
- [Nested control structures](nested-control-structures.md)
