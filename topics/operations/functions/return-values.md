# Return values

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](functions.md)

## Overview

A return statement ends the current function call and communicates a result to the caller.

## Motivation

A calculated result can be reused in another operation only if the program makes it available, rather than merely printing it.

## Concept

return expression evaluates the expression and returns its object to the caller. A bare return or falling off the end returns None. Statements after an executed return in the same call do not run. Printing is a side effect; it is not equivalent to returning a value. A caller may assign, combine or ignore a returned result.

## Implementation

```python
def double(n):
    return 2 * n

result = double(4)
print(result + 1)
```

Expected output:

```text
9
```

## Examples

double returns eight to the caller, which binds result to eight then adds one. A function containing only print(2*n) would display eight but return None; adding one to None fails.

## Common mistakes

Do not name a return variable outside a function and expect the name to become available in the caller. Use the returned object explicitly.

## Practice

### Modify — Apply the concept

Change the function to return the result rather than print it, so the caller can add 1.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=def%20double(n)%3A%0A%20%20%20%20print(2%20*%20n)%0A%0Aresult%20%3D%20double(4)%0A%23%20print(result%20%2B%201)
:width: 100%
:title: Modify — Return values
:::

:::{admonition} Hint
:class: dropdown
Replace print with return, then uncomment the final print.
:::

:::{admonition} Solution / self-check
:class: dropdown
9.
:::

## Related topics

- [Functions](functions.md)
- [Preconditions and postconditions](../../problem-solving/program-design/preconditions-and-postconditions.md)
