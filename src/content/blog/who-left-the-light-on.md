---
title: "Who Left the Light On?"
date: 2026-12-29T09:00:00
tags: ["ai", "agents", "sdlc", "software-delivery", "development", "games"]
cover: "/blog/who-left-the-light-on/cover.webp"
cardTag: "AI · Delivery"
draft: true
---

This week every test was green and my intro animation did not play.

An agent had built it, another run had tested it, and the report was a small
masterpiece of confidence. Two lift doors slide open, a logo glows, a factory
appears. Verified. Then I opened it on my phone, which had not read the report. The
phone was busy loading, the animation kept its own clock, and by the time there was
anything to see the doors had been open for a while. One frame. Technically, it had
played.

Nobody had lied. Everything we checked was fine. We had simply checked it in a place
where nobody would ever stand.

That is my whole view of where software is at the end of 2026, so you may stop here
if you have a meeting. For the others: how we got here, where I think "here" is, and
which lamp I would not switch off.

## Six steps, and what you hand over at each

People like to draw this as a staircase with a robot at the top. I find it more useful
to ask a duller question at every step: **what exactly did I just stop doing myself?**

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/handover.webp"
         alt="A lift shaft with six floors, each darker than the one above, with people and small robots at work. Prompting: you hand over the question and keep everything else. Augmented: you hand over the typing and keep every decision. AI-first: you hand over the first draft and keep reading the code. Orchestrator: you hand over the doing and keep the spec and the rules. Dim factory: you hand over reading the code and keep judging the value. Dark factory: you hand over judging the value too, and keep the bill."
         width="800" height="1320" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Every step hands over one more thing. The last one is the only one you
  cannot see yourself do.</figcaption>
</figure>

**Prompting.** End of 2022. You asked a question in a text box and copied the answer
with the care of someone carrying soup. For about eighteen months, phrasing the
question was a profession with a job title and, in some cases, a hat.

**Augmented.** The AI moved into the editor and finished your sentences. You handed
over the typing. This felt enormous, and in hindsight it was mostly pleasant: typing
was never where the afternoon went.

**AI-first.** You stop asking *can it help with this?* and start with *let it have a
go, and I will read it*. The first draft is no longer yours. This is the step where a
developer becomes a reviewer without anyone sending the email.

**Orchestrator.** Several agents, a specification, and rules, tests and limits around
them, which the trade now calls a *harness*. You hand over the doing. Your day is spent
deciding what "good" means, writing it down, and discovering what you forgot to write
down.

**The dim factory.** You stop reading the code. Fixed tools check it, agents repair what
the tools reject, and the light stays on in one room: the one where a person decides
whether the result was worth having.

**The dark factory.** Named after the real ones, where robots build robots and nobody
pays for lighting. Specification in, software out. That last lamp goes off as well, and
nobody asks whether anyone wanted it.

Dan Shapiro drew the same road as
[five levels](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/),
borrowed from self-driving cars, and his estimate at the start of this year was that
some 90% of the developers who call themselves AI-native were at level two: pairing,
as with a colleague. It is an estimate, not a census, but I have met the 90% and they
are lovely.

## The dark one exists

I would like to report that it is a slide. It is not.

[StrongDM](https://simonwillison.net/2026/Feb/7/software-factory/) runs a small team
with two rules: humans do not write the code, and humans do not review the code. What
they do instead is the interesting part. They keep scenarios *outside* the codebase,
where the agents cannot study for the exam, and they built working copies of the
services they depend on so everything can be tried without consequences. They also
suggest spending at least a thousand dollars a day in tokens per engineer, which puts
the lighting bill in perspective.

[OpenAI](https://openai.com/index/harness-engineering/) described an internal product of
around a million lines of which none were typed by a person. People there *may* review.
They are not required to. And the thing they ran out of was not code but human
attention to check it.

So it works, for a few small teams who put more effort into the checking than most of us
ever put into the building. Notice that neither of them solved it by reading faster.
That is the part that tends to fall off the slide.

## Making got cheap. Approving did not.

A Harvard working paper, summarised in Vinci Rufus's
[state of software factories](https://www.vincirufus.com/en/posts/state-of-software-factories/),
compared 655 companies before and a year after they brought in coding agents. It has not
been peer reviewed yet, so hold it by the edges.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/review.webp"
         alt="Bar chart: change one year after bringing in coding agents. Lines of code plus 44.0 percent. Changes proposed plus 35.7 percent. Problems solved plus 13.7 percent, which the source calls borderline. Waiting time until a person approves plus 56.1 percent."
         width="800" height="800" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Chen and Stratton, 655 firms, as reported by Vinci Rufus in December
  2026. A working paper; the 13.7% is borderline by its own account. The last bar is the
  time between "please look at this" and "fine, put it in".</figcaption>
</figure>

A lot more code, slightly more problems solved, and every change waits half as long again
for a person to say it may go in. We automated the making and left the approving to
somebody with a full calendar.

The usual conclusion is that people must review more, or faster. I think that is the wrong
way out. A person reading the four-hundredth diff of the week is not a safety measure. It
is a very expensive tool that gives a different answer after lunch.

So stop using people as a tool, and use tools as tools.

## Tools check, agents fix, people judge

There are three different questions hiding in the word *review*, and they do not belong to
the same colleague.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/line.webp"
         alt="Six rooms in a loop. One, wish, a person. Two, spec, a person. Three, build, agents. Four, check, fixed rules. Five, fix, agents: check and fix go round until everything is green. Six, value, a person. From value an arrow goes back up to wish: what it was worth shapes the next wish. The rooms with people are lit, the rooms with tools and agents are dark."
         width="800" height="736" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Rooms four and five can go round all night. Nobody has to be there. Room six
  is the one with a chair in it.</figcaption>
</figure>

**Is it correct?** That goes to deterministic tooling: compilers, types, tests, security
scans, contract checks, architecture rules, performance limits. Same input, same verdict,
at three in the morning and on a Friday. Not another AI giving an opinion about the first
one. A rule.

**Then who repairs it?** Agents. They get the rejection, fix it, and hand it in again until
the light is green. They are superb at this, because a failing check is the one
instruction that cannot be misunderstood. The agent proposes. It does not get to mark its
own homework.

**Was it worth making?** That one is ours. Does it do what somebody needed, does it work
where they stand, would they miss it? No tool can say, because the answer is not in the
code.

My animation failed in room six. Rooms three, four and five were impeccable.

## Which lamps to leave on

You do not decide this per company, whatever the strategy deck says. You decide it per
piece of work, and two questions do most of the job: **how big is the damage if this goes
wrong**, and **can a fixed rule check it, or does it take a person to judge?**

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/where.webp"
         alt="Four rooms, sorted by two questions: how big is the damage if this goes wrong, and can fixed rules check it. Small damage and rules can check it: let it run dark, tools check, agents fix, nobody looks, for example updating a package. Big damage and rules can check it: dark with more locks, meaning more rules, a small first release and a way back, for example calculating a payment. Small damage but only a person can judge it: dim, look at the result now and then, for example the wording of an internal report. Big damage and only a person can judge it: leave the light on, a person tries it first and asks if this is what we wanted, for example deciding who gets refused."
         width="800" height="1010" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Nobody reads code in any of these rooms. Bottom right is where I would keep
  people, chairs and a kettle.</figcaption>
</figure>

If you want something to do on Monday, take the last ten remarks people made in a review
and ask of each one: could a tool have said this? My guess is that eight are about naming,
formatting or a missing test, and could. The other two are the reason you hired somebody.

Three habits that follow from it:

- **Turn every remark into a rule.** If a person finds the same thing twice, the second
  time was the tooling's fault. The checks are now the product you maintain.
- **Keep one test the builder has never seen.** If the same agent writes the code and the
  exam, you are measuring its consistency.
- **Judge the value where the user stands.** On the phone, on the train, in the wrong
  language. A green tick is a statement about the place where it was ticked.

## Where this goes

I do not know, and I am in decent company. This year's
[International AI Safety Report](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026)
describes four paths to 2030: progress stalls, slows, carries on or speeds up. It calls
all of them plausible, and its experts do not agree on which.

What I notice is that the steps never felt like steps. I am happy to stop reading code. I
would like to notice the day I stop asking what it is for, and I suspect I won't. It will
be a busy Thursday, the last forty will have been fine, and the button will say *Approve*.
Handing over control is rarely a decision. It is a series of perfectly reasonable
yeses.

That last thought kept bothering me, and it turned out not to fit in a diagram. So I
made it into a game. It is called **[Otto's Dark Factory](/apps/ottos-dark-factory/)**:
you dig out a software company underground, hire people who want coffee, and are helped
by Otto, an extremely polite AI god who only ever asks yes or no. The game never warns
you about anything. Neither did Thursday. You can
[play it in your browser](https://ottosdarkfactory.mityjohn.com/), it is free, and
yes is quite often the right answer. That is rather the trouble with it.

---

*Completely Serious Disclaimer: this post was drafted with the help of an AI and does not
go out until a person has read it with a light on. Any remaining errors are therefore
the person's, which is precisely the arrangement being recommended.*
