# Geographical inquiry (Esri)

*Status: supplementary draft — pending editorial and technical review.*

**Prerequisites:** None for the approach. [Overview](../problem-formulation/problem-solving-approaches.md).

## Overview

Esri's geographic inquiry process organises investigation of spatial questions through five activities: asking, acquiring, exploring, analysing and acting on geographical knowledge.

## Motivation

Spatial questions often require a definition of location, distance, scale and the population of interest before computation can help.

## Concept

| Activity | Purpose |
| --- | --- |
| Ask | Frame a geographical question relevant to a place or spatial relationship. |
| Acquire | Collect or locate suitable spatial data and check their quality. |
| Explore | Inspect maps, tables and patterns; notice missing values and unusual cases. |
| Analyse | Apply appropriate geographic reasoning and computational methods. |
| Act | Communicate findings, support a decision or identify a next investigation. |

![Five geographic inquiry activities with feedback from action to asking new questions.](../../../assets/diagrams/esri-geographic-inquiry.svg)

These activities support inquiry and may be revisited as new information becomes available.

## Worked example

Which neighbourhood has the poorest access to public transport? Define access (for example, walking time to a bus stop); acquire stop locations, walking networks and residential locations; map possible gaps; compute network-based travel times; report underserved areas and uncertainty. A straight-line distance may be a poor substitute where barriers or road layouts matter. A recommendation to study a new stop is different from actually installing one.

## Limitations and common mistakes

Do not confuse a map with an explanation. Data quality, spatial scale, accessibility assumptions and the needs of different groups matter. Acting on findings can generate new questions.

## Practice

### Create — Apply the approach

How would you investigate access to a campus library using a map and a table?

:::{admonition} Hint
:class: dropdown
Think about access for people using different travel modes.
:::

:::{admonition} Solution / self-check
:class: dropdown
Define travel time or distance, acquire a suitable network and destinations, inspect data, compare results, and explain which access gaps deserve further investigation.
:::

## Related topics

- [Problem-solving approaches](../problem-formulation/problem-solving-approaches.md)
- [Socratic inquiry in programming](../problem-formulation/socratic-inquiry-in-programming.md)
- [Program development process](../program-design/program-development-process.md)

## References and further reading

- Esri Press, *Mapping Our World: GIS Lessons for Educators*, [The geographic inquiry process](https://downloads2.esri.com/ESRIpress/images/99/FrontMatter.pdf#page=21).
