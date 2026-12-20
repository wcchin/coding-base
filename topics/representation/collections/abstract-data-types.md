# Abstract data types

*Status: draft — reference reading, pending editorial review.*

**Prerequisites:** [Lists](lists.md) and [Functions](../../operations/functions/functions.md).

## Overview

An abstract data type (ADT) specifies values and permitted operations independently of how they are stored.

## Motivation

Separate what clients need to do from how those operations are implemented.

## Concept

A stack supports push, pop and inspection of whether it is empty; the last item added is the first removed. A list is one possible implementation, not the definition of the ADT. Specify operation behavior, including empty-state behavior, before implementing.

## Implementation

```python
def push(stack, value):
    stack.append(value)

def pop(stack):
    return stack.pop()

stack = []
push(stack, 'A')
push(stack, 'B')
print(pop(stack))
```

## Examples

A stack can track undo actions. Client code can use the agreed operations without depending on list indexing. For this example, popping an empty stack raises IndexError; a different contract could explicitly handle that condition.

## Common mistakes

Do not confuse the ADT with its implementation or assume every operation is allowed. An abstraction can be implemented through functions without requiring classes.

## Practice

Predict which value is popped above. Modify the interface to provide an `is_empty` operation. Create an operation contract for a queue (first in, first out).

:::{admonition} Solution / self-check
:class: dropdown
Self-check: `B`; `return len(stack) == 0`; a queue needs an enqueue and dequeue operation and defined empty behavior.
:::

## Related topics

[Lists](lists.md), [Functions](../../operations/functions/functions.md), [Abstraction barriers](../../problem-solving/program-design/abstraction-barriers.md).
