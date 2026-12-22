# Call stack

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](../functions/functions.md), [Variable scope](../functions/variable-scope.md), [Recursive functions](recursive-functions.md).

## Overview

The call stack is a conceptual model of active function calls. Each call has its own frame of execution state, including local bindings and where control should resume.

## Motivation

Call stacks explain why recursive calls can use the same parameter name with different values, and why results return in reverse order.

## Concept

A call creates a frame and suspends its caller. Calls are last-in, first-out: the most recent active call returns first. When the callee finishes, control resumes in its caller. In recursion there may be multiple frames of the same function, each with separate local bindings. Frames refer to objects rather than necessarily storing copies. Python tracebacks show active calls related to an exception; recursion depth limits guard against excessive nested calls. This is a logical model, not a diagram of physical addresses.

## Implementation

```python
def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)

print(total(3))
```

Expected output:

```text
6
```

## Examples

At the deepest point, four calls to total are active (not counting the surrounding module frame). The topmost call returns zero first.

| Frame (top to bottom) | Parameter | Pending work |
|---|---:|---|
| total(0) | 0 | Return 0 |
| total(1) | 1 | 1 + returned result |
| total(2) | 2 | 2 + returned result |
| total(3) | 3 | 3 + returned result |

As frames return in order, results are 0, 1, 3 and 6. The separate `n` bindings explain why the waiting outer calls retain their original values.

![Four stack frames at the deepest call: total(0) on top, waiting total(1), total(2) and total(3) below; return values propagate as 0, 1, 3 and 6.](../../../assets/diagrams/recursive-call-stack.svg)

## Common mistakes

A call stack is not a collection of all calls ever made, and calling recursively does not modify all earlier parameters. Do not assume Python optimizes tail-recursive calls into loops.

## Practice

### Predict — Apply the concept

How many total frames are active at the deepest point for total(2), and what are their parameters?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20total(n)%3A%0A%20%20%20%20if%20n%20%3D%3D%200%3A%0A%20%20%20%20%20%20%20%20return%200%0A%20%20%20%20return%20n%20%2B%20total(n-1)%0Aprint(total(2))
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Include the base-case frame, not the module frame.
:::

:::{admonition} Solution / self-check
:class: dropdown
Three frames with n=2, n=1, n=0; the final result is 3.
:::

## Related topics

- [Base and recursive cases](base-and-recursive-cases.md)
- [Recursive functions](recursive-functions.md)
- [Objects and references](../../representation/variables-and-objects/objects-and-references.md)
