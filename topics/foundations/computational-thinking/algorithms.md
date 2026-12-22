# Algorithms

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Computational thinking](computational-thinking.md)

## Overview

An algorithm is a precise sequence of steps for solving a class of problems. It describes the method independently of a particular programming language.

## Motivation

To split a collection of books equally, a procedure should work for any valid number, not just one example.

## Concept

An algorithm specifies inputs, operations, outputs and assumptions. For finite tasks it should terminate for valid inputs. Two algorithms may solve the same problem differently; compare correctness, clarity and resources. Code is an implementation, while pseudocode can express the method without Python-specific syntax.

## Implementation

```python
books = 17
shelves = 4
print(books // shelves, books % shelves)
```

Expected output:

```text
4 1
```

## Examples

For positive shelf counts, divide books into equal whole counts and report the remainder. Here four books fit on each shelf and one remains. The method requires a non-negative count and a positive number of shelves.

## Common mistakes

One set of worked numbers is an example, not a general algorithm. Always specify what inputs are permitted.

## Practice

### Modify — Apply the concept

Change the number of books to 26 and the number of shelves to 5. Predict and verify the distribution.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=books%20%3D%2017%0Ashelves%20%3D%204%0Aprint(books%20%2F%2F%20shelves%2C%20books%20%25%20shelves)
:width: 100%
:title: Modify — Algorithms
:::

:::{admonition} Hint
:class: dropdown
The quotient counts full groups; the remainder is what is left.
:::

:::{admonition} Solution / self-check
:class: dropdown
5 1.
:::

## Related topics

- [Pseudocode](pseudocode.md)
- [Requirements and constraints](../../problem-solving/problem-formulation/requirements-and-constraints.md)
