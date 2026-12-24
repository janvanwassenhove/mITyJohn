---
title: "The Two That Went Missing"
date: 2026-12-24T13:00:00
tags: ["ai", "llm", "programming", "scrum", "development"]
cover: "/blog/the-two-that-went-missing/cover.webp"
cardTag: "Development · SCRUM"
draft: false
---

Almost exactly a year ago I published
[a rather confident post](/blog/scrum-2-0-0-programming-by-intent-and-a-little-faith/)
about SCRUM 2.0. You describe what you want in an `#INTENT` block, a model turns it
into code, and the program runs. The subtitle was *Programming by Intent (and a
Little Faith)*.

This month I sat down to give the language its update, and discovered how much
work the word *faith* had been doing. In 2.0, every `#INTENT` failed. Not some of
them. The instructions for the model contained a tidy list of arithmetic operators,
`+ - * / // %`, and Java took that last percent sign for a formatting code. It
crashed right there, before any AI had been asked anything. The most ambitious
feature in the language had been defeated by punctuation, in the sentence that
explained punctuation.

Nobody filed an issue. I choose to read that as politeness.

## One, three

So I went looking for what else was quietly wrong, and wrote this:

```
SAY "one"
SYA "two"
SAY "three"
```

A typo. Everybody makes them. Here is what SCRUM said about it:

```
one
three
```

No error and no warning. The two had been dropped from the sprint and nobody had
thought to mention it, which I will admit is a faithful simulation of several
projects I have worked on.

It got better, in the sense that it got worse:

| You write | SCRUM 2.1.0 answered | SCRUM 2.1.1 |
| --- | --- | --- |
| `a IS 5`, then `SAY a-1` | `-1` | `4` |
| `SAY 1000000 * 1000000` | `2147483647` | `1000000000000` |
| `IF true` … `ELSE` … | ran the `ELSE` | runs the `IF` |
| `price IS 100`, then `SAY prize + 21` | `null21` | an impediment |
| item 5 of a backlog with 2 items | `null` | an impediment |

My favourite is the third row. A condition that is literally the word *true*, and
the language looked at it, weighed the evidence, and went with the alternative.

## A wrong answer is worse than no answer

A crash is embarrassing, but it is honest. It stops, it makes a scene, somebody
fixes it. A wrong answer keeps going. `null21` gets printed, copied into a
spreadsheet and presented on a slide, and by the time anybody frowns at it there
is a steering committee attached.

It matters twice as much once a model writes part of your program. When I make a
typo, I at least have a vague memory of my own intentions. When generated code
contains one, and the language shrugs and carries on, there is nobody left in the
building who noticed. The compiler is supposed to be the colleague who did not
get swept up in the enthusiasm.

So 2.1.1 has one rule: **you get the right answer, or you get an impediment.**
Never something in between.

```
+----------------------------------------------------------------+
|  SCRUM IMPEDIMENT - BACKLOG ITEM NOT READY                     |
+----------------------------------------------------------------+

FILE typo.scrum, LINE 2

DURING BACKLOG REFINEMENT I COULD NOT UNDERSTAND THIS PART:
    SYA "two"

BECAUSE:
    There is no operator between `SYA` and `two`. Did you mean SAY?

IMPEDIMENT CODE: SCRUM-SYNTAX-UNEXPECTED-001
```

The file, the line, the code, the reason, and a suggestion. It is a better
impediment than most I have heard raised at a stand-up, and it does not ask to
take it offline.

If you maintain anything that reads other people's input, steal this exercise. Do
not test whether your tool works. Write ten small programs that are *wrong*, and
see how many of them it is happy with. It takes an hour, and you will want to sit
down for it.

## Faith, now with a receipt

The other half of the work was `#INTENT` itself. It works, which I realise is an
unusual thing to announce as a feature.

It also no longer cares whose model you use. In 2.0 the providers were written
into the Java code. Now they are a list in a text file: Claude, Grok, OpenAI,
Gemini, Mistral, OpenCode, or a model on your own machine through Ollama, which
costs nothing and tells nobody. A program can even say who it would like to work
with:

```
#TEAM claude, ollama

USER STORY "Greeting"
    #INTENT
    Display a friendly greeting to the user.
    #END INTENT
END OF STORY

Greeting USING []
```

If the first one is unavailable, the next one is asked. Generated code has to get
past the parser before anything runs. If it does not, the model gets its own
mistake back and may try again, which is more or less how I was trained as well.

And you do not have to take anyone's word for the result:

```
scrum --refine greeting.scrum > greeting-refined.scrum
```

That gives you the same program with every intent replaced by the code that was
written for it. Read it. Save it. From then on it is ordinary SCRUM that does the
same thing every time, and no AI is involved in running it.

One honest limit: SCRUM can check that generated code is *valid*. It cannot check
that it is what you *meant*. That part of the review is still yours, and I have
bad news about anyone who tells you otherwise.

## You no longer need Java to avoid Java

Installing a language that was meant to be friendlier than Java used to begin
with installing Java. That has been addressed. On Windows, in PowerShell:

```
irm https://github.com/janvanwassenhove/scrum/releases/latest/download/install.ps1 | iex
```

On Linux and macOS:

```
curl -fsSL https://github.com/janvanwassenhove/scrum/releases/latest/download/install.sh | sh
```

No administrator rights, no `JAVA_HOME`, no afternoon.

## Next sprint

There is now a [roadmap](https://github.com/janvanwassenhove/scrum/blob/master/ROADMAP.md),
written as a backlog because of course it is. The items I am most looking forward
to:

- **Stories that keep to themselves.** At the moment a user story can see, and
  change, the variables of whoever called it. Realistic, but not something to
  encourage.
- **A rehearsal mode**, to try generated code somewhere it can't do any harm.
- **Acceptance criteria in the language**, with `GIVEN`, `WHEN` and `THEN`, so
  that "is this what I meant" becomes something you can run.
- And later a small workbench of our own, to walk through a story line by line.

It is a plan and not a promise, and it is open: if one of these is your kind of
strange, there is an issue tracker that has been far too quiet.

SCRUM turns four in January. It now tells you when something is wrong, which is
earlier than most of us managed.

---

*Completely Serious Disclaimer: no user stories were harmed in the making of this
release. One was found to have been missing since the beginning. Its family has
been informed, on line 2.*

- [SCRUM 2.1.1 on GitHub](https://github.com/janvanwassenhove/scrum/releases/tag/v2.1.1)
- [The SCRUM page, with downloads](/apps/scrum-programming/)
- [Getting started with `#INTENT`](https://github.com/janvanwassenhove/scrum/blob/master/docs/GETTING-STARTED-INTENTS.md)
