# Parameters and arguments

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](functions.md), [Variables](../../representation/variables-and-objects/variables.md)

## Overview

Parameters are names defined by a function's interface; arguments are the values supplied when calling it.

## Motivation

A reusable fare function needs values for distance and rate, instead of depending on one fixed calculation.

## Concept

When a call executes, Python evaluates arguments and binds parameters to the corresponding objects. Positional arguments bind in order; keyword arguments name a parameter. A parameter can have a default value. Parameter bindings are local to the call; reassigning a parameter does not rebind the caller's name. Mutating a shared mutable object can be observed by the caller.

## Implementation

```python
def fare(distance, rate=2):
    return distance * rate

print(fare(5))
print(fare(5, rate=3))
```

Expected output:

```text
10
15
```

## Examples

The first call binds distance to 5 and uses the default rate 2. The second supplies a keyword rate of 3. Default values are evaluated at definition time, so avoid mutable defaults unless sharing is intentional.

## Common mistakes

Passing arguments in the wrong order can produce incorrect results. A call with too few required arguments raises TypeError.

## Practice

### Predict — Apply the concept

Explain why changing a numerical parameter does not change the caller's variable.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20increase(n)%3A%0A%20%20%20%20n%20%3D%20n%20%2B%201%0A%20%20%20%20return%20n%0A%0Avalue%20%3D%204%0Aprint(increase(value)%2C%20value)
:width: 100%
:title: Predict — Parameters and arguments
:::

:::{admonition} Hint
:class: dropdown
Track the local parameter and caller name separately.
:::

:::{admonition} Solution / self-check
:class: dropdown
5 4.
:::

## Related topics

- [Variable scope](variable-scope.md)
- [Objects and references](../../representation/variables-and-objects/objects-and-references.md)
- [Mutability and immutability](../../representation/variables-and-objects/mutability-and-immutability.md)
