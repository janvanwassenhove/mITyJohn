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
    <img src="/blog/who-left-the-light-on/steps.webp"
         alt="Six rooms below each other, getting darker. Prompting: you hand over the question and keep everything else. Augmented: you hand over the typing and keep every decision. AI-first: you hand over the first draft and keep reading the code. Orchestrator: you hand over building and the workflow and keep the spec and every approval. Dim factory: you hand over the routine approvals and keep the spec and the risky calls. Dark factory: you hand over the last approvals and keep the spec and the bill."
         width="800" height="1320" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Six steps, with what you hand over and what you keep. A company can be on several of them at the same time.</figcaption>
</figure>

My own posts follow the same path. In the summer of 2025 I
[built a music game in two evenings](/blog/from-hitster-to-hipster-building-a-music-game-with-agentic-ai-in-just-2-evenings/),
with AI doing much of the typing while I took the decisions. A year later I moved this website
to a new platform by [writing a brief](/blog/write-the-brief-not-the-prompts/) of 870 lines and
letting an agent carry it out. For my robot assistant I set up
[a backlog and a loop](/blog/a-backlog-a-loop-and-226-units/), in which the agent picks up a
piece of work, builds it, tests it and records what it measured.

The names of the last two steps come from manufacturing. A dark factory is a plant where
robots do the work, so nobody needs the lights on. Dan Shapiro
[used the term for software](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
in January, for a black box that turns specifications into software. In most descriptions
[people still write the specification](https://www.dash0.com/knowledge/agentic-software-engineering-terminology),
but nobody reads the code or approves a change before it ships.

The dim factory is a newer term and not an established one yet. Sonar, which sells code checks itself, describes it in a
[sponsored article](https://www.technologyreview.com/2026/12/11/1152208/why-dim-software-factories-are-the-way-forward/)
of this month. People decide up front what the software must do and what an agent is allowed to change. After that
they only step in when a decision carries risk, for example when a change would break something for a client.

So the difference between the last three steps is in the approval. An orchestrator
[directs several agents](https://addyosmani.com/blog/future-agentic-coding/) and approves what each of them delivers, with
or without reading every line. In a dim factory only the risky changes come past a person, and in a dark factory none.

I use that light as a metaphor in the rest of this post. A lamp that is on means that a person
is looking.

## More code, and a longer queue

The best figures I know come from a Harvard working paper by Chen and Stratton, which followed
655 companies up to August 2026. Vinci Rufus discusses it in his
[state of software factories](https://www.vincirufus.com/en/posts/state-of-software-factories/)
of this month. It hasn't been peer reviewed yet.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/queue.webp"
         alt="Bar chart: change one year after bringing in coding agents. Lines of code plus 44.0 percent. Changes proposed plus 35.7 percent. Problems solved plus 13.7 percent, which the source calls borderline. Time from review request to merge plus 56.1 percent."
         width="800" height="800" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Change twelve months after introducing coding agents.  The 13.7% is borderline according to the source.</figcaption>
</figure>

A year after bringing in agents, these companies produce 44% more code and resolve about 14% more
issues, and that last figure is a borderline result. The time between asking for a review and merging the
change grew by 56%. LinearB sees the same thing from another
angle: in its [November figures](https://linearb.io/resources/ai-code-review-bottleneck), a pull
request made by an agent can wait more than five times as long for a reviewer as one made by a
person.

In June I wrote that [the workflow is the new unit of software
delivery](/blog/the-workflow-is-the-new-unit-of-software-delivery/), because the bottleneck had
moved from writing code to validating it. These figures point the same way. We made one station
on the line a lot faster and left the next one as it was.

Letting a second AI do the review doesn't solve it either. A
[preprint from December](https://leaddev.com/technical-direction/ai-code-review-misses-75-of-hidden-vulnerabilities)
tested sixteen AI review set-ups on changes that fixed a bug and also
added a vulnerability. They stopped about one in four. According to the same article, 47% of the
respondents in a LeadDev survey say their team uses the same agent to write the code and to review it.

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

**Companies** need more time, and they differ a lot. Two examples from Rufus's overview: StrongDM's AI team works by the rule that people neither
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

These differences cause problems. Buying new tools without changing the way you check the work gives you
a longer queue, and the effect of not hiring juniors only shows years later.

## How I would organise it

I don't think the answer is to have people read more code. For most work I'd rather have nobody read it, so
that people can spend their time on the question whether the software does what it was made for. That only works if
something else does the checking, and does it better than we did.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/flow.webp"
         alt="Six rooms in a loop. One, intent: a person. Two, spec: a person together with an agent. Three, build: agents. Four, check: fixed rules. Five, fix: agents, going back and forth with the check until it is green. Six, value: a person judges whether it was worth making, and that shapes the next intent."
         width="800" height="736" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>The dark part of the line can run all night. The lit part needs people who know what the client wanted.</figcaption>
</figure>

It starts with intent: what somebody wants to achieve, within which limits, and what they are willing
to give up for it. That part comes from people. Agents already help with the next step, turning intent into a
specification. In [current spec-driven
workflows](https://github.com/addyosmani/agent-skills/blob/main/skills/spec-driven-development/SKILL.md) the
agent asks questions until the requirements are concrete, writes the draft and then has to stop until a person
approves it. I'd take that approval seriously, because everything further down the line is checked against
the specification. If the misunderstanding is in there, every test will confirm it.

Researchers now call this *intent engineering*. A [paper from this month](https://arxiv.org/abs/2612.14807)
argues that intent should be kept and versioned like any other artefact. Today it mostly sits in a prompt that
is gone when the session ends.

Correctness is a job for deterministic tools: compilers, tests, security scans, contract checks,
architecture rules. They give the same answer every time. When one of them rejects something, an agent repairs
it and offers it again until it passes. That only holds if the agent can't change the checks and doesn't know
all of the test scenarios, because adjusting the test is also a way to pass it. Tools also miss what nobody wrote a rule for,
such as a design that gets harder to maintain with every change.

At the end of the line a person judges whether the result does what was intended, and whether it was worth
having. One of the teams in Rufus's overview already works like this. Its people review videos, screenshots
and other evidence that the software works, and leave the code itself alone.

How much of that you can leave in the dark depends on the work, so I'd decide it per type of work
and not for the company as a whole.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/looks.webp"
         alt="Three rooms from dark to light, under the question: when does a person look? Dark room: nobody looks, if a test can tell you it is right, for example cleaning up code that must keep working the same. Dim room: someone looks now and then, if a mistake is only annoying, for example a change to an internal report. Lit room: someone looks every time, if a mistake can hurt somebody, for example a change in how loans are granted."
         width="800" height="850" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>A question to ask for every type of work, before the first agent starts on it.</figcaption>
</figure>

## Will intent be enough?

If agents already draft the specification, the next question is whether we'll still need to guide them there, or
whether they can work from intent alone. Today they can't, at least not reliably. A
[study from October](https://arxiv.org/abs/2610.17757) gave eight current models the same tasks twice, once with the
full specification and once with the kind of incomplete instruction people often write. Their success rate dropped by
53 to 67 points. In [another benchmark](https://arxiv.org/abs/2610.31854), agents first had to clarify a real freelance
assignment with a simulated client and then build it. The best one passed 67% of the tasks.

There are signs that this will shift. In the October study, 52% of the useful requirements that people added later could
have been derived from the project itself, so a better agent wouldn't have had to ask. And
[practitioners who work with specifications](https://arxiv.org/abs/2608.25202) agree that a spec should capture the
intent. The researchers add that implementation details may help the agent, but also make a spec go out of date
sooner.

I expect our part of the specification to shrink to the intent, the limits and the way we'll recognise a good result. The
agent works out the rest from the code and the context, and comes back with a question when it can't. That still takes
guidance, but earlier in the process and about other things than we're used to.

Agents can already take care of the workflow. In Claude Code, for example, an agent can
[write its own workflow](https://claude.com/resources/articles/introducing-dynamic-workflows-in-claude-code): it divides
the work, starts tens to hundreds of subagents and has the results checked before it reports back. We no longer have to
draw every step in advance, but the limits do need our attention. In a
[benchmark from this summer](https://arxiv.org/abs/2606.31174), models that managed a team of subagents handed out more access
than the work required. Even with the best one, at most half of that access was actually used. A
[small study from November](https://arxiv.org/abs/2611.05094) found that the weak point was the agent in charge, because it ran
the checks and also judged them. So I'd let agents arrange their own work, and keep the checks, the permissions and the
budget somewhere they can't change them.

## What to expect in the next two years

Checking will become a product of its own. The trade calls everything around the model the harness. Birgitta Böckeler
[describes two kinds of controls](https://martinfowler.com/articles/harness-engineering.html) in it. Guides, such as
instructions and architecture rules, steer an agent before it starts. Sensors, such as tests and linters, look at the result
afterwards and tell the agent what is wrong, so that it can correct most mistakes itself before a person has to look. When
the same mistake keeps coming back, it is up to people to improve the harness. So it needs an owner, a budget and
maintenance, like any other product. For architects this is good news, because an architecture rule that a tool enforces is
harder to ignore than one in a document.

The bill becomes part of the design as well. In the benchmark from this summer, the cost of the models
differed by a factor of more than a hundred and their scores by less than four. I'd keep track of what an
accepted change costs, including the attempts that were rejected.

I also expect something to go wrong in public. Forrester
[expects](https://www.forrester.com/blogs/predictions-2027-software-development/) that in 2027
AI-generated code will reach production without enough review or accountability, badly enough to bring
down a company. The question who answers for that is getting a legal side too. The new European
[product liability rules](https://eur-lex.europa.eu/eli/dir/2024/2853/oj/eng) are meant for products that come on
the market after 9 December 2026, and they treat software as a product. I'd make sure to know today who answers
for a change that no person has read.

The choice between buying and building shifts as well. In a
[study from October](https://arxiv.org/abs/2610.30307), 32% of the respondents said they had skipped at
least one software purchase because they could build it with agents. The authors are careful about what that
is worth in money. Building it yourself also means maintaining it yourself, and that part of the bill
comes later.

And the work of a developer moves further towards the two ends of the line. Understanding the client,
describing what is needed and recognising a good result become the larger part of the job.

## Where it could end

Nobody knows how fast the tools will keep improving. In November the AI Futures Project said it
[expects](https://blog.aifutures.org/p/q35-timelines-update-looks-like-the) AI that outperforms human AI
researchers in the course of 2027, unless development is slowed down on purpose. That same month the Forecasting Research Institute
[concluded](https://forecastingresearch.org/research/recursive-self-improvement) that public
measurements don't clearly show progress accelerating, although internal figures from AI companies suggest it.
I wouldn't build a plan on either of them. What we can do is look at where we'd end up with the choices we're
making now.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/ends.webp"
         alt="Four possible outcomes. The dim factory: machines do the work, and people step in where a decision carries risk. The dark factory: everything runs by itself, and after a while nobody may be able to explain it. The brake: progress or money slows down, and whoever kept the skills carries on. The late one: everything is checked by hand, and the client has gone elsewhere."
         width="800" height="1010" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Which one you get depends partly on the pace of the technology and partly on what you handed over along the way.</figcaption>
</figure>

**The dim factory** is the outcome I'd aim for. The machines do most of the work, the checks are solid, and people step in
where a decision carries risk. There are still people who can explain what the software is for and why it works the way it does.

**The dark factory** will be the right choice for some work, and it will be cheap and fast. I wouldn't
count on incidents to bring people back in, because agents are learning to handle those as well. A large cloud
provider [reports](https://arxiv.org/abs/2606.09122) that its agents resolve more than 90% of common network
incidents without a person. Unfamiliar problems are harder. In a
[test from September](https://arxiv.org/abs/2610.00648) with faults in real applications, the best set-up solved
64%, and in [another one](https://arxiv.org/abs/2609.33023), where faults kept coming in and overlapped, the best
agent scored 41 out of 100. I expect those numbers to go up. What an agent can't decide for you is whether the system
still does what you wanted it to do, and who answers for it when it doesn't. If nobody has looked for two years,
there may be nobody left who can say.

**The brake** is the scenario where progress stalls, prices go up or a regulator steps in. Organisations that kept
their knowledge can carry on at a lower speed. Those that let it go will need
years to rebuild it.

**The late one** is for organisations that wait until everything is certain. Their work is checked and
well documented, but their clients have gone to somebody who was quicker.

How you slide from one into another is what the game from the introduction is about. In
[Otto's Dark Factory](/apps/ottos-dark-factory/) you run a software company underground and decide which lamps
stay on, while a very polite AI offers to take over one task after another. Refusing everything ends
badly, and so does accepting everything. You can
[play it in your browser](https://ottosdarkfactory.mityjohn.com/) or install it on desktop or mobile.

## Where I would start

- **Make a list of what you've already handed over.** For each type of work, write down who or what checks
  it today. Expect some discussion, because the answers tend to differ per person.
- **Turn review comments into rules.** Take the last twenty and see which ones a tool could have made.
  Every rule you add takes work out of the queue for good.
- **Separate the builder from the examiner.** Keep a set of scenarios the building agent has never seen.
- **Keep people in training.** Give juniors work where they have to judge a result and explain why, with
  somebody experienced next to them.
- **Agree on who can switch the light back on.** Decide beforehand who may stop the line, and try it once
  before you need it.

We will hand over a good deal more in the coming years, and for most of it I'm in favour. I'd just like us to
decide on each lamp ourselves.
