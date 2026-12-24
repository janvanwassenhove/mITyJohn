---
title: "Done, According to Whom?"
date: 2026-12-24T18:00:00
tags: ["ai", "llm", "programming", "scrum", "testing"]
cover: "/blog/done-according-to-whom/cover.webp"
cardTag: "Development · SCRUM"
draft: false
---

The Hello World on [the SCRUM page](/apps/scrum-programming/) does what every Hello
World does. It introduces the language, it reassures the visitor, and it prints two
friendly words.

Except for the last part. It described an epic, with a story, with a review, and then
it ended. Nobody ever started the story. If you copied it, saved it and ran it, you
got a respectful silence. It had been on this site for months, neatly formatted, in
colour, and as far as I was concerned it was done.

I found out while preparing SCRUM 2.2, which is out today and which is, with some
irony, mostly about the word *done*. Run the same program now and it says this:

```
There is nothing to run: this program describes its work, but never starts it. Add for example:

    work IS NEW SampleStories
    work::HelloWorld USING []
```

I have sat through quarterly plannings that could have used that message.

## A small matter of my age

You can write an `#INTENT` in SCRUM: you describe what you want, a language model
writes the code. [Last time](/blog/the-two-that-went-missing/) I admitted that SCRUM
can check whether such code is *valid*, but not whether it is what you *meant*. So 2.2
lets you write down what you meant:

```
USER STORY "Birth year" USING [ age, year ]
    #INTENT
    Give the year of birth of someone who is age years old in year, as the answer.
    #END INTENT
END OF STORY

ACCEPTANCE CRITERIA "Fifty in 2026 is 1976"
    WHEN born IS "Birth year" USING [ 50, 2026 ]
    THEN born = 1976
END OF CRITERIA

ACCEPTANCE CRITERIA "A newborn counts too"
    THEN "Birth year" USING [ 0, 2026 ] = 2026
END OF CRITERIA
```

One subtraction. I gave it to a small model on my own laptop and ran
`scrum --test`. What follows is not a dramatisation. This is the code it wrote:

```
SAY "Enter your age:"
ASK age
birthYear IS 2026 - age
RETURN ANSWER birthYear
```

It had been handed the age. It had been handed the year. It thanked me for neither,
asked the customer for the age again, and used a year of its own. Perfectly valid
SCRUM. The verdict:

```
NOT DONE  Fifty in 2026 is 1976
          line 3: ASK age
          There is no prepared answer for `age`
```

Fair enough. I rewrote the intent the way you would for a new consultant: *Return year
minus age. Both are already known, so do not ask for them.*

```
DONE      Fifty in 2026 is 1976
DONE      A newborn counts too

2 of 2 acceptance criteria are met
```

Two out of two. Green. Time for cake. And then I made the mistake of reading the code:

```
RETURN ANSWER 2026 - age
```

## The tests were mine

It still ignored the year. Both of my criteria happened to use 2026, so both of them
agreed that this was excellent work. The model had not cheated. It had met the
acceptance criteria to the letter, which is precisely what suppliers do, and precisely
what I had asked for.

So I added the one I should have started with:

```
ACCEPTANCE CRITERIA "Other years exist"
    THEN "Birth year" USING [ 50, 2000 ] = 1950
END OF CRITERIA
```

```
NOT DONE  Other years exist
          One side is `1976` and the other is `1950`
```

Then `scrum --fresh`, which makes the model try again. Same intent, not a word
changed, and out came `RETURN ANSWER year - age`. Three out of three.

If you let a model write code in any language at all, take these two home:

- **Vary every input at least once.** If all your examples share a value, that value
  is not being tested. It is being recommended.
- **The same prompt gave wrong code and right code, minutes apart.** So the prompt is
  not what you keep. Keep the code that passed, and keep the criteria that say why.

That second one is now how SCRUM works. Generated code is stored in a small readable
file next to your program. As long as the intent does not change, the same code runs,
and no AI is asked anything. You commit it, you review it, and your build runs without
a model in the room.

## A rehearsal, for code you have just met

Some code you would rather not meet for the first time in front of an audience.
`scrum --rehearse` runs a program with prepared answers, and with limits on steps,
time and size. An iteration that never ends used to be a Tuesday. Now:

```
REHEARSAL REVIEW: 1000001 steps in 221 ms, 0 answers used

This rehearsal is stopped after 1000000 steps. Is there an iteration that never ends?
```

A million steps in under a quarter of a second and nothing to show for it. We have all
worked on that project.

## The story that set the budget to zero

One more, and this one is entirely my own work. No AI was involved.

```
USER STORY "Innocent"
    budget IS 0
END OF STORY

budget IS 500
Innocent USING []
SAY "Budget: " AND budget
```

Up to 2.1.1 this printed `Budget: 0`. Any story could reach into the program that
called it and rearrange the furniture. In 2.2 it prints `Budget: 500`. A story sees
what you give it with `USING`, its own names, and whatever its epic shares, because
the stories in one epic are supposed to know about each other.

Programs are also checked before they start. SCRUM used to run until it tripped, which
meant the invoices had gone out before anybody noticed the reminder did not exist. Now
there is a sprint planning first:

```
Nothing has run yet. There are 2 impediments in plan.scrum:

LINE 3
    SAY "Total: " AND totaal
`totaal` has no value here. Did you mean total?

LINE 4
    Remindr USING [ total ]
There is no USER STORY Remindr. Did you mean Reminder?
```

All problems at once, before the first line runs. I am told some teams do this with
people.

Oh, and `0.1 + 0.2` is `0.3`. It used to be `0.30000000000000004`, which is a fine
answer for a physicist and a poor one for an invoice.

## Next, Next, Finish

Windows now has a setup wizard, with a Next button, as God and 1995 intended. macOS
has a `.pkg`, Linux has a `.deb` and an `.rpm`, and none of them need Java. They are
not signed yet, so Windows and macOS will describe me as an unknown publisher, which
is harsh but accurate.

If you already have SCRUM programs, run `scrum --validate` on them first. A story that
quietly borrowed a name from outside now has to ask for it, and that command finds
nearly all of those. The
[roadmap](https://github.com/janvanwassenhove/scrum/blob/master/ROADMAP.md#moving-to-22)
has the short list of what to change.

After that, I would suggest writing your acceptance criteria before you let anything,
or anyone, write the code. It will not guarantee that you get what you meant. It does
mean you find out from a computer, in half a second, instead of from a customer.

The Hello World on the website has been fixed, by the way. It says hello.

---

*Completely Serious Disclaimer: the birth years in this post are correct, give or take
a birthday. That was not in the acceptance criteria.*

- [SCRUM 2.2.0 on GitHub](https://github.com/janvanwassenhove/scrum/releases/tag/v2.2.0)
- [The SCRUM page, with downloads](/apps/scrum-programming/)
- [Getting started with `#INTENT`](https://github.com/janvanwassenhove/scrum/blob/master/docs/GETTING-STARTED-INTENTS.md)
