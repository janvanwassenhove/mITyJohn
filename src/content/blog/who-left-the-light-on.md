---
title: "Who Left the Light On?"
date: 2026-12-28T09:00:00
tags: ["ai", "agents", "sdlc", "software-delivery", "architecture", "leadership"]
cover: "/blog/who-left-the-light-on/cover-factory.webp"
cardTag: "AI · SDLC"
---

_What AI has brought to the software lifecycle, why nobody is moving at the same speed, and where this could end up._

In October 2023 I [wrote here](/blog/code-crafters-and-ai-wizards/) that developers would turn
into orchestrators of AI-driven processes. Three years later that is a fairly ordinary job
description. Agents work on a software task for hours without help, and there are companies
where people no longer write or read the code.

Most organisations, meanwhile, don't deliver anywhere near as much faster as those stories
suggest. I think that gap says more about where we are than the latest model does. So this
post looks at what AI has changed in the way we build software, why the speeds are so far
apart, and which outcomes I consider realistic for the next few years. The drawings along the
way come from [a small game](/apps/ottos-dark-factory/) I made about the same question, and I'll
come back to that at the end.

## What it has brought so far

The change came in steps, and at every step we handed over a bit more of the work.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/handover.webp"
         alt="A lift shaft with six floors, each darker than the one above, with people and small robots at work. Prompting: you hand over the question and keep everything else. Augmented: you hand over the typing and keep every decision. AI-first: you hand over the first draft and keep reading the code. Orchestrator: you hand over the doing and keep the spec and the rules. Dim factory: you hand over reading the code and keep judging the value. Dark factory: you hand over judging the value too, and keep the bill."
         width="800" height="1320" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Six steps, with what you hand over and what you keep. Most companies are on several of them at the same time.</figcaption>
</figure>

My own posts follow the same path. In the summer of 2025 I
[built a music game in two evenings](/blog/from-hitster-to-hipster-building-a-music-game-with-agentic-ai-in-just-2-evenings/),
with AI doing much of the typing while I took the decisions. A year later I moved this website
to a new platform by [writing a brief](/blog/write-the-brief-not-the-prompts/) of 870 lines and
letting an agent carry it out. For my robot assistant I set up
[a backlog and a loop](/blog/a-backlog-a-loop-and-226-units/), in which the agent picks up a
piece of work, builds it, tests it and records what it measured.

The names of the last two steps come from manufacturing. A dark factory is a plant where
robots do the work, so nobody needs the lights on. In software it means that a specification
goes in and a working product comes out, with nobody looking at the code or at the result. In a
dim factory the machines do the same work, but somebody still judges whether the result is what
was needed.

I use that light as a metaphor in the rest of this post. A lamp that is on means that a person
is looking.

## More code, and a longer queue

The best figures I know come from a Harvard working paper by Chen and Stratton, which followed
655 companies up to August 2026. Vinci Rufus discusses it in his
[state of software factories](https://www.vincirufus.com/en/posts/state-of-software-factories/)
of this month. It hasn't been peer reviewed yet.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/review.webp"
         alt="Bar chart: change one year after bringing in coding agents. Lines of code plus 44.0 percent. Changes proposed plus 35.7 percent. Problems solved plus 13.7 percent, which the source calls borderline. Waiting time until a person approves plus 56.1 percent."
         width="800" height="800" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Change twelve months after introducing coding agents. The 13.7% is borderline according to the source. The orange bar is the time between asking for a review and merging the change.</figcaption>
</figure>

A year after bringing in agents, these companies produce 44% more code and resolve about 14% more
issues. Getting a change approved takes 56% longer. LinearB sees the same thing from another
angle: in its [November figures](https://linearb.io/resources/ai-code-review-bottleneck), a pull
request made by an agent can wait more than five times as long for a reviewer as one made by a
person.

In June I wrote that [the workflow is the new unit of software
delivery](/blog/the-workflow-is-the-new-unit-of-software-delivery/), because the bottleneck had
moved from writing code to validating it. These figures point the same way. We made one station
on the line a lot faster and left the next one as it was.

Letting a second AI do the review doesn't solve it either. A
[preprint from December](https://leaddev.com/technical-direction/ai-code-review-misses-75-of-hidden-vulnerabilities)
gave sixteen AI review set-ups a series of changes with a vulnerability hidden inside, and on
average they stopped one in four. According to the same article, 47% of the engineers in a
LeadDev survey use the same agent to write the code and to review it.

## Four speeds at the same time

When people disagree about how fast this is going, they are often looking at different things.
I see at least four speeds.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/speeds.webp"
         alt="Four rooms, each with its own speed. The tools: the tasks they can handle double in length every four months or so. The companies: a year after bringing in agents, 44% more code and 14% more problems solved. The rules: a European law from 2024 that applies to high-risk systems from December 2027. The people: years of practice before somebody can judge what is good."
         width="800" height="1010" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>The same three years, seen from four different rooms.</figcaption>
</figure>

**The tools** are the fastest. METR, which measures how long a task an AI can complete on its own,
[reported in November](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) that this
length now doubles about every 3.6 months. In its newest test set, the best public models
succeed about half the time on tasks that would take a person up to 27 hours. METR adds that its tests may overestimate what the models
can do in real work, which is worth remembering before you put the number in a business case.

**Companies** need more time, and they differ a lot. Two examples from Rufus's overview: StrongDM has a small team where people neither
write nor review the code. At Stripe, agents produce over 1,300 pull requests a week, and a person
still reviews every one of them. In many other places AI is a better autocomplete. You find the same
spread inside a single company, where one team experiments with agents and the team next door
maintains a core system from the nineties that nobody dares to touch.

**The rules** take years. The European AI Act dates from 2024, and this summer the obligations for
most high-risk systems were [moved to December
2027](https://eur-lex.europa.eu/eli/reg/2026/1744/oj). By then the tools will have gone through
several generations.

**People** are the slowest, and I don't mean that as a reproach. Judging whether a solution is any
good takes years of practice, and we're not sure yet where the next generation will get it.
Stanford's [payroll study](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/),
updated in August, puts employment of 22 to 25-year-olds in the occupations most exposed to AI 19% below
where it would have been had it kept up with other jobs. The authors call it an early indicator and
don't claim that AI is the cause. The Harvard paper finds no effect on the total number of engineers.

Trouble starts where these speeds meet. A company that buys the newest tools without changing how it
checks the work gets a longer queue. A company that stops hiring juniors will notice it years later,
when it needs somebody who can tell good from bad.

## How I would organise it

I don't think the answer is to have people read more code. I'd rather have them read none at all, and
spend their time on the question whether the software does what it was made for. That only works if
something else does the checking, and does it better than we did.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/line.webp"
         alt="Six rooms in a loop. One, wish, a person. Two, spec, a person. Three, build, agents. Four, check, fixed rules. Five, fix, agents: check and fix go round until everything is green. Six, value, a person. From value an arrow goes back up to wish: what it was worth shapes the next wish. The rooms with people are lit, the rooms with tools and agents are dark."
         width="800" height="736" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>The dark part of the line can run all night. The lit part needs people who know what the client wanted.</figcaption>
</figure>

Correctness is a job for deterministic tools: compilers, tests, security scans, contract checks,
architecture rules. They give the same answer every time, and they don't get tired by the end of the
afternoon. When one of them rejects something, an agent repairs it and offers it again until it passes.
People come in at both ends. They decide what is worth making, and they judge whether the result is
worth having.

How much of that you can leave in the dark depends on the work, so I'd decide it per type of work
and not for the company as a whole.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/when.webp"
         alt="Three rooms from dark to light, under the question: when does a person look? Dark room: nobody looks, if a test can tell you it is right, for example updating a package. Dim room: someone looks now and then, if a mistake is only annoying, for example the text of an internal report. Lit room: someone looks every time, if a mistake can hurt somebody, for example deciding who gets a loan."
         width="800" height="850" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>A question to ask for every type of work, before the first agent starts on it.</figcaption>
</figure>

One of the teams in Rufus's overview already works more or less like this. Its people review videos,
screenshots and other evidence that the software works, and leave the code itself alone.

## What to expect in the next two years

Checking will become a product of its own. The rules, tests and scenarios around the agents, which the
trade now calls a harness, need an owner, a budget and maintenance. For architects this is good news,
because an architecture rule that a tool enforces has a better life than one in a document.

Something will also go wrong in public. Forrester
[expects](https://www.forrester.com/blogs/predictions-2027-software-development/) that in 2027
AI-generated code will reach production without enough review or accountability, badly enough to bring
down a company. I'd make sure to know today who answers for a change that no person has read.

The choice between buying and building shifts as well. In a
[study from October](https://arxiv.org/abs/2610.30307), 32% of the respondents said they had skipped at
least one software purchase because they could build it with agents. The authors are careful about what that
is worth in money. Building it yourself also means maintaining it yourself, and that part of the bill
comes later.

And the work of a developer moves further towards the two ends of the line. Understanding the client,
describing what is needed and recognising a good result become the larger part of the job. We'll have to
train people for that on purpose, since they used to learn it by writing the code we no longer ask them to
write.

## Where it could end

Nobody knows how fast the tools will keep improving. The AI Futures Project
[expects](https://blog.aifutures.org/p/q35-timelines-update-looks-like-the) AI that outperforms human AI
researchers in the course of 2027, unless development is slowed down on purpose. The Forecasting Research Institute
[concluded two weeks later](https://forecastingresearch.org/research/recursive-self-improvement) that public
measurements don't clearly show progress accelerating, although internal figures from AI companies suggest it.
I wouldn't build a plan on either of them. What we can do is look at where we'd end up with the choices we're
making now.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/outcomes.webp"
         alt="Four possible outcomes. The dim factory: machines do the work, people still decide what it is for. The dark factory: everything runs by itself and nobody can explain it any more. The brake: progress or money slows down, and whoever kept the skills carries on. The late one: everything was checked by hand, all of it correct, and the client has gone elsewhere."
         width="800" height="1010" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Which one you get depends partly on the pace of the technology and partly on what you handed over along the way.</figcaption>
</figure>

**The dim factory** is the outcome I'd aim for. The machines do most of the work, the checks are solid, and
there are still people who can explain what the software is for and why it works the way it does.

**The dark factory** will be the right choice for some work, and it will be cheap and fast. The risk
is in how you get there. If you arrive because every single step seemed sensible, you may find out
during an incident that nobody understands the system any more.

**The brake** is the scenario where progress stalls, prices go up or a regulator steps in. Organisations that kept
their knowledge can carry on at a lower speed. Those that let it go have a problem that money doesn't solve
quickly.

**The late one** is for organisations that wait until everything is certain. Their work is correct and
well documented, and their clients have gone to somebody who was quicker.

How you slide from one into another is what the game from the introduction is about. In
[Otto's Dark Factory](/apps/ottos-dark-factory/) you run a software company underground and decide which lamps
stay on, while a very polite AI offers to take over one task after another. Refusing everything ends
badly, and so does accepting everything. You can
[play it in your browser](https://ottosdarkfactory.mityjohn.com/).

## Where I would start

- **Make a list of what you've already handed over.** For each type of work, write down who or what checks
  it today. Expect some discussion, because the answers tend to differ per person.
- **Turn review comments into rules.** Take the last twenty and see which ones a tool could have made.
  Every rule you add takes work out of the queue for good.
- **Separate the builder from the examiner.** Keep a set of scenarios the building agent has never seen, and
  don't let the same agent approve its own work.
- **Keep people in training.** Give juniors work where they have to judge a result and explain why, with
  somebody experienced next to them.
- **Agree on who can switch the light back on.** Decide beforehand who may stop the line, and try it once
  before you need it.

We will hand over a good deal more in the coming years, and for most of it I'm in favour. I'd just like us to
decide on each lamp ourselves, while there is still somebody in the room who knows where the switch is.
