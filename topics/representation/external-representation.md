# External representation

How do we represent data for input, storage, exchange or interpretation?

External representations include text input, files, tables, charts and other forms that communicate information beyond the working program. A CSV file can be passed to another program; a table can support exact lookup; a chart can reveal patterns. Visual representation is one important form, but external data can also be machine-readable.

A program may store a cost as the integer `150` cents and output either `Cost: $1.50` for a person or a machine-readable record such as `{"cost_cents": 150}`. The appropriate form depends on the purpose and what needs to be preserved.

## Topics

- [Persistent data](persistent-data/index.md)
- [Visual representation](visual-representation/index.md)
- [Multiple representations](multiple-representations.md) — a cross-cutting topic also relevant to internal representation.

See [Internal representation](internal-representation.md) and [Input and output](../operations/data-manipulation/input-and-output.md).
