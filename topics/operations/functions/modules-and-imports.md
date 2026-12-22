# Modules and imports

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Functions](functions.md), [Programming environments](../../foundations/programming-languages/programming-environments.md).

## Overview

A module is a unit of Python code with its own namespace, often a .py file. Imports allow a program to use objects from another module.

## Motivation

Reusable functions are easier to maintain when related operations are organised together rather than duplicated across scripts.

## Concept

`import module` binds a module object to a name; access its members using dot notation. `from module import name` binds the requested object directly. `as` supplies an alternative local name. Python has a standard library and can also load installed third-party modules; a local module must be discoverable on the import path. The first ordinary import executes the module's top-level code and later imports typically use the cached module. If a file should run a demonstration only when executed as a script, put that demonstration under `if __name__ == "__main__":`.

## Implementation

```python
import math
from statistics import mean

print(math.sqrt(81))
print(mean([10, 20, 30]))
```

Expected output:

```text
9.0
20
```

## Examples

Imagine a local file named conversions.py containing `def metres_to_km(metres): return metres / 1000`. Another script in the same folder can use `import conversions` and call `conversions.metres_to_km(2500)`. This interface avoids duplicating the conversion.

The worked example uses standard-library modules rather than external packages. A browser-based Python environment may have a different package availability from a locally installed interpreter.

## Common mistakes

Avoid naming a local file math.py or random.py if that could shadow a standard module. Avoid wildcard imports because they obscure the origin of names. Importing a file is not the same as copying its functions into your source code.

## Practice

### Modify — Apply the concept

Use the math module to compute the square root of 144 and the ceiling of 2.3.

:::{iframe} https://wcchin.github.io/coding-base/practice/index.html?code=import%20math%0Aprint(math.sqrt(81))%0A%23%20Print%20the%20ceiling%20of%202.3
:width: 100%
:title: Modify — Apply the concept
:::

:::{admonition} Hint
:class: dropdown
Use math.sqrt and math.ceil.
:::

:::{admonition} Solution / self-check
:class: dropdown
12.0 and 3.
:::

## Related topics

- [Modular programming](../../problem-solving/program-design/modular-programming.md)
- [Documentation](../../problem-solving/program-design/documentation.md)
- [Program execution](../../foundations/computing-fundamentals/program-execution.md)
