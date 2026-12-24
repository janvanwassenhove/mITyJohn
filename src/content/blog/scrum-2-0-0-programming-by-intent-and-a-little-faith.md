---
title: "SCRUM 2.0.0 — Programming by Intent (and a Little Faith)"
date: 2025-12-29T22:03:32
updated: 2026-12-24T15:00:00
tags: ["ai", "generative-ai", "llm", "programming", "scrum", "development"]
cover: "/wp-content/uploads/2025/12/ChatGPT-Image-29-dec-2025-22_48_04-768x768.webp"
cardTag: "AI · GenAI"
wpId: 688
wpSlug: "scrum-2-0-0-programming-by-intent-and-a-little-faith"
---

> **Correction, 24 December 2026.** This post used to say that SCRUM compiles to Java. It does not, and it never did. SCRUM is an interpreter written in Java: it reads your program and executes it directly on the JVM, without producing any Java code. It also promised that no AI is involved in production, which is only true once you save the refined program. The text below has been corrected, and the diagram that illustrated the mistake has been retired. What else went wrong in 2.0 is confessed in [The Two That Went Missing](/blog/the-two-that-went-missing/).

There’s a moment in every side project when it stops being fun and starts becoming serious.  
For SCRUM, that moment is version **2.0.0**.

Not because the syntax suddenly got stricter, or because someone wrote a 40-page spec. But because intent itself became a **first-class citizen** in the language. SCRUM 2.0.0 isn’t about writing less code for the sake of cleverness—it’s about reducing cognitive overhead, lowering accidental complexity, and letting developers express _what they want to happen_, not just _how_ to make it happen.

This release marks the point where SCRUM moves from “interesting experiment” to something you can genuinely reason about, build with, and trust.

![](/wp-content/uploads/2025/12/ChatGPT-Image-29-dec-2025-22_48_04-2-768x768.webp)

And yes, this involves **Large Language Models, before your program runs**.  
No, they do not make things up while it is running.  
And yes, this will feel slightly uncomfortable at first. That’s normal.

---

## The Traditional Way: Java, Boilerplate, and Determination

Let’s start with the familiar and (occasionally) love: **traditional Java**.

In Java, even the simplest business rule requires a fair amount of ceremony. You describe intent indirectly, through classes, methods, conditionals, and defensive code. The compiler doesn’t care _why_ you’re doing something—only that the syntax is valid and the types line up.

```
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello world!");
    }
}
```

That’s the _simple_ version. The moment you add input, logic, validation, or state, Java politely reminds you that:

-   Types matter
-   Structure matters
-   And yes, you _will_ write all of it yourself

Java is explicit, powerful, and unforgiving — which is exactly why it scales.  
But it also means the _intent_ (“say hello”) gets buried under _implementation_.

That precision has value. It’s explicit, predictable, and leaves very little room for interpretation. But it also comes at a cost: verbosity, boilerplate, and a growing gap between business intent and implementation. The more complex the domain, the more effort is spent translating _meaning_ into mechanics.

## Classic SCRUM: Still Explicit, Much More Human

SCRUM already made a big step forward by expressing logic in **business-readable terms**.

SCRUM already tried to close that gap.

Instead of low-level constructs, you describe behavior using structured concepts like actors, conditions, and outcomes. You’re no longer writing “code that happens to implement a rule”; you’re writing the rule itself.

Still, classic SCRUM remains explicit. Every condition, every edge case, every branch must be spelled out. It’s readable, but it’s still exhaustive. You describe intent—yet you do so in full detail, step by step.

Here’s _Hello World_ in classic SCRUM:

```
#SPRINTGOAL Deliver our first Scrum program

EPIC "SampleStories"

    USER STORY "HelloWorld"

        #REVIEW Our first Scrum Program
        SAY "Hello world!"

    END OF STORY

END OF EPIC
```

Compared to Java:

-   Less syntax noise
-   Clear structure
-   Still 100% explicit
-   Still fully deterministic

You write the logic.  
The interpreter executes exactly that logic.  
No guessing involved.

This style remains fully valid in SCRUM 2.0.0., but SCRUM 2.0.0 asks a dangerous question:

> What if we didn’t have to spell out everything?

## Now Add `#INTENT`: Same Language, New Dimension

SCRUM 2.0.0 introduces a new option — **not a replacement** — called `#INTENT`.

The same _Hello World_, expressed as intent:

```
EPIC "HelloWorldApp"
    USER STORY "Greeting"
        #INTENT
        I want to create a simple greeting that displays "Hello from SCRUM!" to the user.
        #END INTENT
    END OF STORY
END OF EPIC

app IS NEW HelloWorldApp
app::Greeting USING []
```

This is where things feel… different.

There’s no `SAY`.  
No explicit output statement.  
No visible implementation.

And yet — the program runs exactly as expected.

This is not pseudo-code. It’s not documentation. It’s not a comment.

It’s **executable intent**.

At first glance, this feels like cheating. Where are the conditions? The checks? The branching logic? The answer is simple—and slightly uncomfortable: they’re inferred.

But importantly, they’re inferred before the program starts, not while it runs.

---

## What Actually Happens (Without Hand-Waving)

Here’s the important part, stripped of buzzwords and wishful thinking.

Everything **starts as SCRUM**.

When SCRUM encounters a `#INTENT` block, this is what really happens:

1.  The intent goes to a language model, which translates it into **SCRUM, not Java**.
2.  The generated SCRUM replaces the `#INTENT` block and has to get past the parser, just like handwritten SCRUM. No special privileges.
3.  The interpreter executes the complete program on the JVM.

By the time the first story runs, the AI has done its work.

There is one catch. SCRUM does this again on every run, so the model is asked again every time and may answer differently. Since version 2.1 you can write the result to a file and run that instead:

```
scrum --refine greeting.scrum > greeting-refined.scrum
```

### What This Explicitly Means

Once you have saved the refined program:

-   No AI dependency when it runs
-   No calls to a model in production
-   No “creative interpretation” after deployment

\-> Deterministic execution  
\-> Predictable JVM behavior  
\-> Safe to use in CI/CD, because the same code runs every time

Think of it as **AI-assisted SCRUM authoring**, followed by **ordinary SCRUM execution**.

Or more simply:

> The AI helps _write_ SCRUM.  
> SCRUM runs the SCRUM.  
> Java, underneath, does what Java always does.

That separation is not an implementation detail —  
it’s the entire point.

## Java vs SCRUM vs SCRUM + Intent

Let’s put all three side by side:

| Aspect | Java | Classic SCRUM | SCRUM with `#INTENT` |
| --- | --- | --- | --- |
| **Expressiveness** | Low | Medium-High | Very High |
| **Boilerplate** | High | Medium | Minimal |
| **Cognitive Load** | High | Medium | Low |
| **Runtime Predictability** | Very High | Very High | Very High, once saved |
| **Who You Trust** | Compiler | Interpreter | Interpreter + Model |
| **Faith required** | None | None | Just a a little 🙂 |

That last row is honest. Yes, intent requires trust. But it’s **bounded trust**: refine once, inspect the result, save it, with the ability to reject or override the result.

Java asks:

> “How exactly do you want this done?”

Classic SCRUM asks:

> “What is the structure and logic of this story?”

SCRUM with `#INTENT` asks:

“Can you explain what you want to happen?”

## Why AI Before the Run Changes Everything

Many modern tools sprinkle AI _into the running program_.  
SCRUM deliberately does not.

By keeping AI **out of the running program**, and with the refined code saved, SCRUM preserves:

-   Deterministic execution
-   Debuggable behavior
-   CI/CD safety
-   Production sanity

The AI helps _write_ the code — then steps aside.

If Java is a strict professor  
and classic SCRUM is a pragmatic architect,  
then `#INTENT` is the whiteboard session where you explain the idea first.

## When Should You Use Each Style?

Use **Java** when:

-   You need raw control and performance
-   You enjoy explicitness
-   You’re building large ecosystems with strict contracts

Use **classic SCRUM** when:

-   You want clarity without ceremony
-   You value readable structure
-   You want zero magic

Use **`#INTENT`** when:

-   Boilerplate outweighs meaning
-   You want to express business behavior directly
-   You’re prototyping or exploring logic
-   You’d rather explain than implement

And yes — you can mix all of this freely.

---

## Java 25 Compatibility: Standing on Very Solid Shoulders

While `#INTENT` gets most of the spotlight (and rightly so), **SCRUM 2.0.0 quietly does something equally important**:  
it moves the entire language and SDK to **Java 25 (LTS)**.

This matters more than it sounds.

SCRUM may _look_ playful on the surface, but under the hood it is still very much a **serious interpreter on a serious runtime** — and Java 25 provides exactly the kind of stability that makes experimental ideas safe to use.

### Why Java 25?

By targeting Java 25, SCRUM gains:

-   Long-term stability (LTS means boring — in the best possible way)
-   Modern JVM performance and GC improvements
-   Strong tooling support across IDEs and CI pipelines
-   Predictable behavior across platforms

In other words:  
even if your SCRUM code feels a bit… expressive…  
the runtime underneath is rock solid.

### A Familiar Runtime for Java Developers

For anyone coming from Java, this should feel reassuring.

-   SCRUM programs are executed directly by an interpreter written in Java
-   Errors surface with JVM-level precision (wrapped in SCRUM storytelling)
-   Debugging still happens in a world of stack traces, types, and line numbers

The **intent-driven magic happens before your program starts**.

Once refined and saved:

-   There is no AI involved
-   There is nothing left to guess
-   There is only ordinary SCRUM, interpreted on a modern JVM

Think of it this way:

> SCRUM may speak in stories,  
> but Java 25 makes sure those stories always end the same way.

### Why This Combination Works

Putting it all together:

![](/wp-content/uploads/2025/12/ChatGPT-Image-29-dec-2025-23_03_05-768x768.webp)

-   **Java** provides predictability, performance, and maturity
-   **Classic SCRUM** provides structure and human readability
-   **`#INTENT`** provides expressive power and reduced boilerplate

SCRUM 2.0.0 doesn’t try to replace Java.  
It builds _on top of it_ — carefully.

And that’s what makes the whole “programming by intent” idea believable:  
because beneath the optimism and natural language  
there’s a JVM that does not care about feelings.

Which is exactly what you want in production.

---

## Faith, Carefully Applied

Programming by intent feels unfamiliar at first.

You hesitate.  
You reread your sentences.  
You realise that vague language produces vague software — just like vague requirements always did.

That discomfort is intentional.

SCRUM 2.0.0 doesn’t remove responsibility.  
It **moves it upstream**.

From:

> “Did I write the correct syntax?”

To:

> “Did I clearly explain what I actually want?”

The parser still enforces structure.  
Java 25 still enforces reality.  
A saved program is still deterministic and boring — exactly as it should be.

The only thing that changed is _when_ intelligence enters the process.

Not while your program runs.  
Not in production, if you save the result.  
But early — when design decisions still belong to humans.

Programming by intent isn’t about trusting AI blindly.  
It’s about trusting **clear thinking**, backed by a parser that checks the generated code is valid SCRUM before it runs. Whether it is what you meant is still for you to check.

And yes — that does require a little faith.

But it’s the same faith we’ve always had in:

-   compilers
-   type systems
-   runtimes
-   and well-written code reviews

SCRUM 2.0.0 just asks you to express that faith in full sentences.

Now if you’ll excuse me, I need to explain my next feature to an interpreter —  
clearly, precisely, and with cautious optimism.

---

-   SCRUM 2.0.0 release
    -   [https://github.com/janvanwassenhove/scrum/releases/tag/v2.0.0](https://github.com/janvanwassenhove/scrum/releases/tag/v2.0.0)

-   SCRUM Source @ Github
    -   [https://github.com/janvanwassenhove/scrum](https://github.com/janvanwassenhove/scrum)
