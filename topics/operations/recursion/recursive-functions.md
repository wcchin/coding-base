# Recursive functions

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](../functions/functions.md), [Conditional statements](../control-flow/conditional-statements.md).

## Overview

A recursive function solves a problem by calling itself directly or indirectly on a smaller or simpler instance. Its answer depends on the results of these calls.

## Motivation

Some mathematical definitions and hierarchical structures naturally describe solutions in terms of smaller instances of the same problem.

## Concept

Identify a base case that can be answered directly, a recursive case that makes progress toward that base case, and a way to combine the result. The recursive call creates its own frame and parameter bindings; when it returns, the caller resumes. For non-negative integer n, the sum of 1 to n can be defined as S(0)=0 and S(n)=n+S(n-1). Each call reduces n. The implementation below assumes a non-negative integer; invalid inputs should be rejected when the interface requires validation. Python limits recursion depth, so mathematical termination alone does not guarantee execution for huge inputs.

## Implementation

```python
def sum_to(n):
    if n == 0:
        return 0
    return n + sum_to(n - 1)

print(sum_to(4))
print(sum_to(0))
```

Expected output:

```text
10
0
```

## Examples

For n=4, the function needs sum_to(3); that needs sum_to(2), then sum_to(1), then sum_to(0). When the base case returns zero, the suspended calls return 1, 3, 6 and 10 in reverse order. This is a numerical example of recursion, not a recommendation to replace straightforward iteration. An iterative accumulator or formula can solve the same sum with less call-stack overhead.

## Common mistakes

A recursive function must make progress and return the recursive result where needed. Do not confuse recursion with a loop that reuses one local frame. Negative n violates the example's contract and would not approach zero.

## Practice

### Predict — Apply the concept

Trace the calls and returns for factorial(3).

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20factorial(n)%3A%0A%20%20%20%20if%20n%20%3D%3D%200%3A%0A%20%20%20%20%20%20%20%20return%201%0A%20%20%20%20return%20n%20*%20factorial(n%20-%201)%0Aprint(factorial(3))
:width: 100%
:title: Predict — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
The factorial base case uses the multiplicative identity 1.
:::

:::{admonition} Solution / self-check
:class: dropdown
Calls 3, 2, 1, 0; returned values 1, 1, 2, 6.
:::

### Modify — Recursive arithmetic

Change a recursive total to compute the sum of squares from 1 to n.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20total(n)%3A%0A%20%20%20%20if%20n%20%3D%3D%200%3A%0A%20%20%20%20%20%20%20%20return%200%0A%20%20%20%20return%20n%20%2B%20total(n%20-%201)%0Aprint(total(3))
:width: 100%
:title: Modify — Recursive arithmetic
:::

:::{admonition} Hint
:class: dropdown
Combine n*n with the smaller result.
:::

:::{admonition} Solution / self-check
:class: dropdown
14.
:::

### Create — Count digits

Implement a recursive function returning the number of decimal digits in a non-negative integer (0 has one digit).

:::{admonition} Hint
:class: dropdown
A one-digit number has count one. Otherwise divide by 10 using // and add one.
:::

:::{admonition} Solution / self-check
:class: dropdown
For 427 return 3, for 0 return 1.
:::

## Related topics

- [Base and recursive cases](base-and-recursive-cases.md)
- [Call stack](call-stack.md)
- [Structural recursion](structural-recursion.md)
