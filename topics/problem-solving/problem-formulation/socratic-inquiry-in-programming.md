# Socratic inquiry in programming

*Status: draft — pending editorial and technical review.*

**Prerequisites:** [Problem-solving approaches](problem-solving-approaches.md). No coding experience is required to follow the dialogue.

## Overview

Socratic inquiry is a practice of using purposeful questions to examine assumptions, evidence and reasoning (Paul & Elder, 2006). In programming, it can help us understand a problem, explain a solution, investigate unexpected behaviour and decide whether a result is justified.

The aim is not to ask as many questions as possible, but to ask questions that help us move towards understanding. Direct explanations and examples are also valuable, particularly when learning unfamiliar concepts.

## Motivation

Imagine your program produces an unexpected result. You could ask someone to fix the code immediately, but that may leave you unable to explain the mistake or recognise it next time. By examining the reasoning behind your code, you can learn how to diagnose similar problems independently.

## Concept

### Questions that support reasoning

| Purpose | Example question |
| --- | --- |
| Clarify the task | What result do I need, and what does it represent? |
| Examine assumptions | What have I assumed about the inputs or how the program works? |
| Examine evidence | What result did I expect, and what actually happened? |
| Consider alternatives | Can I represent or solve the problem another way? |
| Explore implications | Would my solution work for a different or unusual input? |

Choose questions that address the uncertainty you actually face. If a question reveals a gap in your knowledge, consult a reference or ask for a direct explanation, then return to the problem.

### Self-questioning and AI-assisted learning

You can use Socratic inquiry independently, with a classmate, a teacher or an AI assistant. When seeking assistance, explain what you want to achieve, what you have tried and where you are uncertain.

For example, you might ask an AI assistant:

> I am learning programming. Help me understand why my result differs from what I expected. Ask me one useful question at a time and give me a small hint if needed. Let me attempt a solution before showing yours. If I lack a necessary concept, explain it clearly.

Treat suggestions as hypotheses to examine, not automatically correct answers. Test them independently, compare results with expectations and explain the final solution in your own words.

## Examples

### A short debugging dialogue

Three friends share a meal costing 60 dollars plus a 12-dollar delivery fee. The total cost is shared equally. A student writes:

```python
meal = 60
delivery = 12
friends = 3

print(meal + delivery / friends)
```

The program runs and prints `64.0`, but each person's share should be 24 dollars. Consider this illustrative dialogue:

| Tutor's question | Student's reasoning |
| --- | --- |
| What should each person pay? | The total is 72 dollars, so each pays 24 dollars. |
| What calculation did your program perform? | It divided 12 by 3, then added 60. |
| What assumption did you make about the order of operations? | I assumed it would add the two costs first. |
| How could you make the intended order explicit? | Put the addition inside parentheses. |
| How will you check that the change works? | The result should be 24, and the three shares should add up to 72. |

The revised program is:

```python
meal = 60
delivery = 12
friends = 3

print((meal + delivery) / friends)
```

Expected output: `24.0`.

The dialogue helps the student discover the role of [operator precedence](../../operations/expressions-and-statements/operator-precedence.md), not just obtain a corrected expression. A further question might ask what should happen if there are no friends to share the cost. That reveals a requirement to handle or exclude zero as an input, rather than another arithmetic mistake.

## Common mistakes

- Asking a question whose answer has already been assumed, instead of allowing alternatives.
- Continuing to ask questions when the learner needs a missing concept explained.
- Mistaking a correct answer for demonstrated understanding.
- Accepting a tutor's or AI assistant's reasoning without checking it.

## Practice

### Predict — Question your reasoning

A student wants to calculate the average of two scores, 70 and 90, and writes `70 + 90 / 2`.

Before using Python, predict the intended result and the actual result. What assumption caused the difference? How would you explain the correction to another student, and what additional example would you use to check it?

:::{admonition} Hint
:class: dropdown
Ask which operation is evaluated first and whether your calculation matches the mathematical definition of an average.
:::

:::{admonition} Solution / self-check
:class: dropdown
The intended average is 80. The expression evaluates to 115.0 because division happens first. Use `(70 + 90) / 2` to calculate 80.0. Try equal scores, such as 60 and 60: their average must be 60, which provides another simple check.
:::

## Related topics

- [Problem-solving approaches](problem-solving-approaches.md)
- [Program development process](../program-design/program-development-process.md)
- [Operator precedence](../../operations/expressions-and-statements/operator-precedence.md)
- [Debugging](../testing-and-debugging/debugging.md)
- [Test cases](../testing-and-debugging/test-cases.md)

## References and further reading

- Paul, R., & Elder, L. (2006). *The Thinker's Guide to the Art of Socratic Questioning*. Foundation for Critical Thinking. [Guide (PDF)](https://www.criticalthinking.org/files/SocraticQuestioning2006.pdf).
- University of Connecticut, Center for Excellence in Teaching and Learning. (n.d.). [Socratic Questions](https://cetl.uconn.edu/resources/teaching-your-course/leading-effective-discussions/socratic-questions/). Examples of purposeful questioning for learning.
