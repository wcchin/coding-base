# Variable scope

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](functions.md), [Parameters and arguments](parameters-and-arguments.md)

## Overview

Scope describes where a name can be accessed. Local bindings inside a function are distinct from bindings outside it.

## Motivation

Understanding scope prevents accidental reliance on global state and makes functions easier to test.

## Concept

Each function call normally creates local parameter and other local name bindings. Python resolves names by looking in local scope, enclosing function scopes (if any), module globals, and built-ins. Assignment within a function ordinarily makes that name local throughout the function, unless declared global or nonlocal. Prefer explicit arguments and return values.

## Implementation

```python
value = 10

def change(value):
    value = value + 2
    return value

print(change(value))
print(value)
```

Expected output:

```text
12
10
```

## Examples

| Location | name | object value |
|---|---|---:|
| Module before call | value | 10 |
| Function on entry | value | 10 |
| Function after reassignment | value | 12 |
| Module after call | value | 10 |

Local rebinding does not change the module binding.

## Common mistakes

Avoid reading a name before its local assignment: this can raise UnboundLocalError. Mutating a shared object is distinct from rebinding a local name.

## Practice

### Predict — Apply the concept

Which value prints inside the function and which outside?

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=x%20%3D%205%0A%0Adef%20show()%3A%0A%20%20%20%20x%20%3D%208%0A%20%20%20%20print(x)%0A%0Ashow()%0Aprint(x)
:width: 100%
:title: Predict — Variable scope
:::

:::{admonition} Hint
:class: dropdown
There are separate local and global bindings.
:::

:::{admonition} Solution / self-check
:class: dropdown
8 then 5.
:::

## Related topics

- [Objects and references](../../representation/variables-and-objects/objects-and-references.md)
- [Modular programming](../../problem-solving/program-design/modular-programming.md)
