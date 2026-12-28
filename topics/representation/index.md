# Data

Data is what we work with. Representation is how we encode, organise, store and present information. In the [Data and Process framework](../foundations/computational-thinking/computational-thinking.md), Data comprises internal and external representation.

## Internal and external representation

| Component | Purpose | Examples |
|---|---|---|
| Internal representation | Represent data within a working program | Values, types, variables, objects and collections |
| External representation | Represent data for input, storage, exchange or interpretation | Input text, CSV files, reports, tables, charts and maps |

A program may store travel cost as an integer in cents (for example, `cost_cents = 150`). It can present the same amount to a person as `Cost: $1.50`, or export it as a field named `cost_cents` in a data file. A file can be output from one program and input to another. The distinction concerns the program boundary and intended use, not a permanent property of the information. Visual representation is one form of external representation; a table can also support further analysis.

## Why the choice matters

Suppose we are studying student travel to campus. The question we want to answer affects what we collect and how we represent it.

| Information | Possible Python value | Reason |
|---|---|---|
| Student code | `"007"` | Preserve leading zeros |
| Travel mode | `"Bus"` | Record a category |
| Travel time (minutes) | `25` | Support meaningful numerical comparison |
| Travel cost (cents) | `150` | Preserve cent-level amounts for exact integer arithmetic |

If we store only whether a trip took less than 30 minutes, we can count short trips but cannot recover exact durations or calculate their average. If we convert the student code to an integer, we lose its leading zeros. When exchanging the records as CSV, preserve the field names and units and tell the receiving program that student codes are text; CSV alone does not specify their Python types.

A table can help readers look up individual observations, while a chart can help them compare observations. A machine-readable file allows another program to analyse the observations. A well-chosen representation preserves the information needed by the question, supports valid operations and communicates meaning.

## Components

- [Internal representation](internal-representation.md) — values, types, variables, objects and collections.
- [External representation](external-representation.md) — input and output formats, persistent data, tables, charts and multiple representations.

See [Process](../operations/index.md) for the operations and control flow that act on data.
