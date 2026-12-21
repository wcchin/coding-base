# Structural recursion

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Recursive functions](recursive-functions.md), [Base and recursive cases](base-and-recursive-cases.md), [Nested collections](../../representation/collections/nested-collections.md)

## Overview

Structural recursion solves a problem by applying the same operation to smaller components of a recursively organised value, such as nested lists or a tree.

## Motivation

A hierarchical collection can have many levels. Instead of writing a separate loop for each possible level, a recursive function describes one rule for an elementary value and one rule for a composite value.

## Concept

Choose base cases for the simplest structures. For each composite structure, recursively solve the problem for its components and combine their results. Termination follows if each call moves to a strictly smaller part of a finite acyclic structure.

## Implementation

```python
def count_sites(group):
    if isinstance(group, str):
        return 1
    return sum(count_sites(child) for child in group)

regions = [["Library", "Park"], ["Clinic", ["School"]]]
print(count_sites(regions))  # 4
```

The input is a string representing a site or a finite nested list of such strings. The function returns the number of sites; an empty list contributes zero. It counts occurrences, not distinct names.

## Examples

For the first region the two strings contribute one each. For the second, the clinic contributes one and the nested list contributes the school. The root combines two plus two. The same rule works for any finite nesting depth within Python's recursion limits.

## Common mistakes

Do not accidentally iterate through a site name as a collection of characters. A self-referential list violates the acyclic-input assumption and may cause unbounded recursion. Python has a recursion-depth limit, even for finite inputs.

## Practice

- Predict: count sites in an empty group and in a group containing another empty group.
- Modify: return a flat list of site names in traversal order instead of the count.
- Create: sum numeric leaves in a finite nested list of measurements. State your input contract and test a deeply nested case of modest depth.

## Related topics

[Call stack](call-stack.md), [Divide and conquer](../../problem-solving/algorithms/divide-and-conquer.md), [Recursive backtracking](../../problem-solving/algorithms/recursive-backtracking.md).
