---
title: "Who Left the Light On?"
date: 2026-12-28T09:00:00
tags: ["ai", "agents", "sdlc", "software-delivery", "development", "games"]
cover: "/blog/who-left-the-light-on/cover.webp"
cardTag: "AI · Delivery"
---

For the last few days I've been making a game, or rather having one made, and at some
point I was told that the opening animation was finished and tested. Two lift doors slide
open, a logo lights up and behind it you see the factory. I opened it on my phone and
there was no animation at all.

It took some digging to find out why. The phone was so busy loading the game that by the
time it got round to drawing something, the doors were already open. On a fast computer,
which is where all the testing had happened, it looked lovely.

I couldn't really laugh about it either, because by then I had already been stuck on the
third floor of my own game. The automated player got through it without any trouble, since
it knew which button to press. I was standing there with a room full of visitors who
wouldn't go home, wondering what the game wanted from me.

So I've been thinking about which parts of building software I still do myself, and which
ones I stopped doing somewhere along the way without paying much attention.

## How I got here

When you put a few years of this next to each other, with the names people give it these
days, it looks more or less like this:

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/handover.webp"
         alt="A lift shaft with six floors, each darker than the one above, with people and small robots at work. Prompting: you hand over the question and keep everything else. Augmented: you hand over the typing and keep every decision. AI-first: you hand over the first draft and keep reading the code. Orchestrator: you hand over the doing and keep the spec and the rules. Dim factory: you hand over reading the code and keep judging the value. Dark factory: you hand over judging the value too, and keep the bill."
         width="800" height="1320" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>I keep looking at the "you keep" lines. That list gets short rather quickly.</figcaption>
</figure>

I can follow the whole thing through this blog, which is a bit confronting. In October
2023, at the prompting stage, I [wrote here](/blog/code-crafters-and-ai-wizards/) that
developers were turning into "modern alchemists". What most of us were doing at the time
was copying answers out of a chat window and hoping the imports were right.

By the summer of 2025 I was [building a music game in two
evenings](/blog/from-hitster-to-hipster-building-a-music-game-with-agentic-ai-in-just-2-evenings/),
with Claude and Copilot doing a good deal of the typing. I was still there for every
decision, and certainly for the part where Spotify refused to play on a phone. Phones do
keep coming back in these stories.

This summer I moved this website away from WordPress by [writing a
brief](/blog/write-the-brief-not-the-prompts/) of 870 lines and letting the AI get on with
it. A few weeks later, for my robot assistant, there was [a backlog and a
loop](/blog/a-backlog-a-loop-and-226-units/): the agent picked the next piece of work, built
it, tested it and wrote down what it had measured, and I mostly got asked for permission.
That's the orchestrator step, and I'll admit it's a pleasant one. You feel very important.

The last two get mixed up a lot, so a word about those. A *dark factory* is named after the
real ones, where robots do the work and nobody needs the lights on. For software it means
that a specification goes in, working software comes out, and no human looks at it along
the way or afterwards. In a *dim* factory most of that is the same, except that somebody
still looks at the result and says whether it's any good. That's roughly where I am with
the game.

Dan Shapiro made a similar list with
[five levels](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/),
and he reckoned in January that around 90% of the developers who call themselves AI-native
were at level two, with the AI as a sort of pair programmer. It's his estimate, so please
say so if you put it on a slide.

## Does anybody really do the dark one?

A few do. [StrongDM](https://simonwillison.net/2026/Feb/7/software-factory/) has a small
team that works with two rules: people don't write the code and people don't review it.
[OpenAI](https://openai.com/index/harness-engineering/) described an internal product of
about a million lines that nobody typed. Their people are allowed to review, they just
don't have to, and they found that human attention ran out long before the code did.

I expected those stories to be about clever agents. Most of the effort seems to go into the
checking, though. StrongDM tests against scenarios the agents never get to see, and they
built working copies of the services they connect to, so that nothing real can break while
the agents are trying things. They also recommend spending a thousand dollars a day on
tokens per engineer, so I'll be staying in the dim one for a while.

## Where it gets stuck

There's a Harvard working paper that compared 655 companies before and after they started
using coding agents. I know it through Vinci Rufus's
[overview of software factories](https://www.vincirufus.com/en/posts/state-of-software-factories/),
and it hasn't been peer reviewed yet, so take it for what it is.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/review.webp"
         alt="Bar chart: change one year after bringing in coding agents. Lines of code plus 44.0 percent. Changes proposed plus 35.7 percent. Problems solved plus 13.7 percent, which the source calls borderline. Waiting time until a person approves plus 56.1 percent."
         width="800" height="800" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Chen and Stratton, as reported by Vinci Rufus in December 2026. The 13.7% is borderline according to the source. The orange bar is the time between somebody asking for a review and the change going in.</figcaption>
</figure>

They make a lot more code and solve a few more problems, and then it all sits there waiting
for a colleague who also has other things to do.

You could ask people to review more, but I don't believe in that. Anyone who has done ten
code reviews in a row knows that by the end you're mostly checking whether it looks like
the other nine. I'd rather have people not read the code at all, and I'm aware of how that
sounds coming from an architect.

## What I'd do instead

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/line.webp"
         alt="Six rooms in a loop. One, wish, a person. Two, spec, a person. Three, build, agents. Four, check, fixed rules. Five, fix, agents: check and fix go round until everything is green. Six, value, a person. From value an arrow goes back up to wish: what it was worth shapes the next wish. The rooms with people are lit, the rooms with tools and agents are dark."
         width="800" height="736" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>Four and five can go back and forth all night. For six you need to be awake.</figcaption>
</figure>

Most of what we look for in a review can be checked by a tool that gives the same answer
every time. Does it compile, do the tests pass, is there a known security problem in it,
does it stick to the architecture we agreed on? We've had tools like that for years. We
just treated them as the thing you run before the real review starts.

When one of them says no, an agent can fix it and try again until it passes. It doesn't get
tired and it doesn't take it personally. I wouldn't let a second AI decide on its own
whether the first one did a good job, because then I have two opinions and I still don't
know.

What's left for us is whether the thing was worth making and whether it works for the
person who has to use it. The tests said that the third floor of my game could be finished,
and they were right. I still couldn't finish it.

## Which lights I'd leave on

I don't think you can decide this for a whole company in one go. It depends on what you're
making, and the only question I'd ask is when a person really has to look.

<figure class="diagram">
  <div class="diagram-scroll">
    <img src="/blog/who-left-the-light-on/when.webp"
         alt="Three rooms from dark to light, under the question: when does a person look? Dark room: nobody looks, if a test can tell you it is right, for example updating a package. Dim room: someone looks now and then, if a mistake is only annoying, for example the text of an internal report. Lit room: someone looks every time, if a mistake can hurt somebody, for example deciding who gets a loan."
         width="800" height="850" loading="lazy" style="min-width:0" />
  </div>
  <figcaption>If you only have budget for one lamp, I would put it at the bottom.</figcaption>
</figure>

This drawing is a good example of the last one, by the way. The first version had a column
called "hurts a lot", and I sent it back with a big red circle around it because I had no
idea what it meant. The second had four boxes and I didn't get that one either. Both were
neatly drawn and nothing overlapped, so any tool would have been happy with them.

If you want to try something on Monday, take the last ten comments from a code review at
your place and see how many a tool could have made. I'd bet on most of them. Turn those into
a rule and nobody has to type them again, which should also do something for the mood. And
keep a test somewhere that the agent doesn't know about, because if it writes both the code
and the exam, it tends to pass.

## And after that?

No idea. The
[International AI Safety Report](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026)
describes four ways it could go until 2030, from progress coming to a halt to progress
speeding up, and considers all four plausible. The experts who wrote it don't agree on which
one it will be, so I don't feel too bad about not knowing either.

What bothers me a little is how easily it goes. I can't tell you which day I stopped reading
the code. It had gone well a few times and I was busy. I'm fine with that one, but I do hope
I'll notice when I'm about to stop looking at the result as well.

That's also what the game is about. In
**[Otto's Dark Factory](/apps/ottos-dark-factory/)** you run a software company in a cave,
your staff want coffee, and a very polite AI god called Otto keeps offering to take
something off your hands. You can only answer yes or no, and the annoying thing is that yes
is often the sensible answer. It's free and it
[runs in your browser](https://ottosdarkfactory.mityjohn.com/). You can get past the third
floor now, and the intro should work on a phone too. If it doesn't, let me know, because the
tests won't.

---

*Completely Serious Disclaimer: an AI drafted this post. I sent the first version back
because it sounded like one. It then went and read my old posts to find out how I talk,
which I'm still not sure how to feel about.*
