# Problem-solving approaches

*Status: draft — pending editorial and technical review.*

**Prerequisites:** None. No programming experience is required.

## Overview

Learning programming is not just learning a language's syntax. It involves deciding what needs to be solved, designing a solution, examining evidence and judging whether the result is appropriate. Writing code is part of this process, not the whole process.

## Motivation

A program can run without errors and still solve the wrong problem. Before coding, it helps to establish the purpose, requirements and assumptions of a task. While coding, it helps to question our reasoning. Afterwards, we need to evaluate the result rather than simply accept it.

Three complementary approaches can support these habits.

## Concept

### Pólya's problem-solving process

In *How to Solve It*, mathematician George Pólya (1945) outlined a four-part approach to mathematical problem solving. Adapted to programming:

| Step | Guiding question |
| --- | --- |
| 1. Understand the problem | What is the task, what information is available, and what result and constraints must be considered? |
| 2. Devise a plan | What strategy, smaller tasks and procedure could help me solve the problem? |
| 3. Carry out the plan | How can I implement the procedure and check each step? |
| 4. Look back | Does the solution work, what are its limitations, and is there a better approach? |

The process is not a rigid sequence. A failed test may prompt us to change the plan or reconsider our understanding of the problem.

### Socratic inquiry

Socratic inquiry uses purposeful, sustained questioning to examine reasoning rather than merely accept a conclusion (Paul & Elder, 2006; University of Connecticut, n.d.).

Useful questions for programming include:

| Question type | Guiding question |
| --- | --- |
| Clarification | What exactly does the problem ask for? |
| Assumptions | What am I taking for granted? |
| Evidence | How do I know the result is correct? |
| Alternatives | Could another approach work? |
| Implications | When might my solution fail, and why? |

These questions can be used while working independently, discussing a problem with others or evaluating suggestions from an AI assistant. They help us discover and revise our own thinking; they do not replace direct explanations or feedback when those are needed. See [Socratic inquiry in programming](socratic-inquiry-in-programming.md) for a worked debugging dialogue and examples of self-questioning.

### TOAD: Thinking, Observing, Analysing and Deciding

TOAD is a developing educational framework originally formulated for geographical and computational inquiry. The following is an adaptation for introductory programming.

| Function | Guiding question |
| --- | --- |
| Thinking | What should I investigate or solve, and why? |
| Observing | What information is available, and how can I select, represent and assess it as evidence? |
| Analysing | How should I examine the evidence, develop a solution and test or interpret its results? |
| Deciding | What conclusion or action is justified, and why? |

These functions are recursively related, not fixed stages. For instance, analysing test results may reveal that the input representation was inappropriate; new observations may cause the problem itself to be reframed. Computational foundations inform all four functions.

The emphasis is on learner agency: developing the ability to direct an inquiry, question and revise judgments, evaluate assistance and take responsibility for conclusions.

### How the approaches complement each other

| Approach | Main contribution |
| --- | --- |
| Pólya | A process for organising problem solving. |
| Socratic inquiry | A practice of questioning and examining reasoning throughout that process. |
| TOAD | A perspective on the judgments and choices learners exercise throughout inquiry. |

These are complementary perspectives rather than three interchangeable sequences. You need not memorise them to benefit from their guiding questions.

## Examples

Suppose you are asked to calculate the average examination score of a class.

Using Pólya's process, first clarify what counts as a score, then plan to add the valid scores and divide their sum by the number included. Carry out the plan and verify the calculation against simple examples. For scores of 60, 70 and 80, the expected average is 70.

Socratic questions reveal further issues: What if a score is missing? Is a missing score equivalent to zero? What if no valid scores are available? What would make one treatment more appropriate than another?

Through TOAD, consider the purpose of reporting an average (Thinking), how scores and missing values are recorded (Observing), how the average is calculated and checked (Analysing), and which result or response is justified (Deciding). A missing score may require revisiting the original definition rather than automatically treating it as zero.

## Common mistakes

- Starting with code before understanding the task.
- Assuming that a program is correct because it runs or passes one example.
- Treating an AI-generated solution as authoritative without evaluating it.

AI can assist with generating alternatives, writing code and testing ideas. Learners still need to understand the task, evaluate outputs, recognise limitations and justify their decisions.

## Practice

### Create — Reflect on a problem

Choose an everyday problem, such as estimating the time needed to travel to campus. Describe how you would approach it, what information you need, which assumptions you would question and how you would check the result. You do not need to write code.

## Related topics

- [Computational thinking](../../foundations/computational-thinking/computational-thinking.md)
- [Problem definition](problem-definition.md)
- [Requirements and constraints](requirements-and-constraints.md)
- [Test cases](../testing-and-debugging/test-cases.md)
- [Program development process](../program-design/program-development-process.md) — turn these approaches into a practical programming workflow.

## References and further reading

- Pólya, G. (1945). *How to Solve It: A New Aspect of Mathematical Method*. Princeton University Press. [Publisher's page](https://press.princeton.edu/books/paperback/9780691164076/how-to-solve-it). The original source for the problem-solving process; [this concise summary](https://www.cs.hmc.edu/~keller/how_to_solve_it.html) is a useful starting point.
- Paul, R., & Elder, L. (2006). *The Thinker's Guide to the Art of Socratic Questioning*. Foundation for Critical Thinking. [Guide (PDF)](https://www.criticalthinking.org/files/SocraticQuestioning2006.pdf).
- University of Connecticut, Center for Excellence in Teaching and Learning. (n.d.). [Socratic Questions](https://cetl.uconn.edu/resources/teaching-your-course/leading-effective-discussions/socratic-questions/). Practical examples of questioning techniques.
- TOAD: developing educational framework, adapted for introductory programming in this reading. A formal published reference is not yet available.
