---
name: "Scrum Programming Language"
code: "SPL"
tag: "lab"
cat: "lab"
blurb: "An intentional programming language: you write ceremonies, and it runs them on the JVM."
repo: "scrum"
order: 16
wpId: 100
wpSlug: "scrum-programming"
---

## Becoming a Programming Scrum Master

This is the home of the **SCRUM** programming language.  
It is an attempt to make a new custom programming language which is understandable for business as well as for developers and loosely inspired by the Scrum (software development) framework. SCRUM allows developers to express not only instructions, but also intent, which a language model turns into ordinary SCRUM code before the program runs. SCRUM executes that code directly, with an interpreter written in Java.

## Why

So you can become an actual **SCRUM programmer**, instead of being just a “Scrum Master” (without even coding).

![](/wp-content/uploads/2023/01/banner-768x120.webp)

Inspired by being a Rockstar developer (the programming language developed by _Dylan Beattie_) and wanting to really comprehend the creation and work of an actual programming language I decided to develop my own.

As originally being a Java Developer and because Java is widely available I used Java as base for the new language.

## Want to try it out?

The full implementation and documentation can be found on [Github](https://github.com/janvanwassenhove/scrum).  
SCRUM is experimental by design and evolves as a playground for new ideas in programming.

The latest version is at the top of this page. What comes next is on the [roadmap](https://github.com/janvanwassenhove/scrum/blob/master/ROADMAP.md), and every release with its notes is on [Github](https://github.com/janvanwassenhove/scrum/releases).

Intents are not tied to one AI vendor: use a model on your own computer, a cloud provider or a coding agent. The generated code is kept next to your program, so it stays the same until you change the intent. `scrum --refine` shows it, and `scrum --rehearse` tries it with prepared answers and limits.

When something is wrong, SCRUM reports an impediment: the file, the line, the code and what to do about it. Write `SYA` and it asks whether you meant `SAY`. Names, stories and epics are checked before the first line runs, and everything that is wrong is reported at once.

**Installing** needs no Java. Windows has a setup wizard, macOS a `.pkg`, and Linux a `.deb` and an `.rpm`. They are not signed yet, so Windows and macOS warn about an unknown publisher; the [installation guide](https://github.com/janvanwassenhove/scrum/blob/master/docs/SDK-INSTALLATION.md) shows what to do. After that, `scrum --setup` helps you choose an AI, or none.

With [Homebrew](https://brew.sh), on a Mac or Linux:

```sh
brew tap janvanwassenhove/scrum https://github.com/janvanwassenhove/scrum
brew install janvanwassenhove/scrum/scrum-language
```

**Coming from 2.1?** A story now only sees what it gets with `USING`, its own names and what its epic shares. `scrum --validate` finds nearly every program that needs a change.

Older versions:

[SCRUM-v1.3.0](/wp-content/uploads/2025/12/SCRUM-v1.3.0.zip)[Download](/wp-content/uploads/2025/12/SCRUM-v1.3.0.zip)

[SCRUM v1.2.0](/wp-content/uploads/2024/12/SCRUM-v1.2.0.zip)[Download](/wp-content/uploads/2024/12/SCRUM-v1.2.0.zip)

[SCRUM v1.1.0](/wp-content/uploads/2023/04/development.zip)[Download](/wp-content/uploads/2023/04/development.zip)

  
Version history  
v2.2.0 (Java 25 LTS compatible - acceptance criteria, remembered intents, setup wizard, exact decimals)  
v2.1.1 (Java 25 LTS compatible - clear messages instead of silent mistakes)  
v2.1.0 (Java 25 LTS compatible - any AI provider, installer without Java)  
v2.0.0 (Java 25 LTS compatible - programming by intent, CLI support)  
v1.3.0 (Java 21 LTS compatible - introducing API's)  
v1.2.0 (Java 21 LTS compatible)  
v1.1.0 (Java 17 LTS compatible)  
  
A glance of the scrum programming language using the 'Hello World' example:

<div class="spl-sample"><div class="sample-head"><span class="dots"><i></i><i></i><i></i></span><span class="file">hello-world.scrum</span></div><pre><code><span class="c-dir">#SPRINTGOAL</span> Deliver our first Scrum program
&#32;
<span class="c-kw">EPIC</span> <span class="c-str">"SampleStories"</span>
&#32;
    <span class="c-kw">USER STORY</span> <span class="c-str">"HelloWorld"</span>
&#32;
        <span class="c-dir">#REVIEW</span> Our first Scrum Program
        <span class="c-kw">SAY</span> <span class="c-str">"Hello world!"</span>
&#32;
    <span class="c-kw">END OF STORY</span>
&#32;
<span class="c-kw">END OF EPIC</span>
&#32;
sample <span class="c-kw">IS NEW</span> SampleStories
sample::HelloWorld <span class="c-kw">USING</span> []</code></pre><div class="sample-foot">the ceremonies are the syntax</div></div>

A story is done when its acceptance criteria say so, and `scrum --test` checks them:

<div class="spl-sample"><div class="sample-head"><span class="dots"><i></i><i></i><i></i></span><span class="file">total.scrum</span></div><pre><code><span class="c-kw">USER STORY</span> <span class="c-str">"Total"</span> <span class="c-kw">USING</span> [ amount, vat ]
    <span class="c-kw">RETURN ANSWER</span> amount + amount * vat / 100
<span class="c-kw">END OF STORY</span>
&#32;
<span class="c-kw">ACCEPTANCE CRITERIA</span> <span class="c-str">"21% is added"</span>
    <span class="c-kw">GIVEN</span> amount <span class="c-kw">IS</span> 100
    <span class="c-kw">WHEN</span> total <span class="c-kw">IS</span> Total <span class="c-kw">USING</span> [ amount, 21 ]
    <span class="c-kw">THEN</span> total = 121
<span class="c-kw">END OF CRITERIA</span></code></pre><div class="sample-foot">DONE &nbsp; 21% is added</div></div>

SCRUM also allows expressing intent directly:

<div class="spl-sample"><div class="sample-head"><span class="dots"><i></i><i></i><i></i></span><span class="file">intent.scrum</span></div><pre><code><span class="c-kw">USER STORY</span> <span class="c-str">"Greeting"</span>
    <span class="c-dir">#INTENT</span>
    Display a friendly greeting to the user.
    <span class="c-dir">#END INTENT</span>
<span class="c-kw">END OF STORY</span></code></pre><div class="sample-foot">When SCRUM encounters an <span class="c-dir">#INTENT</span> block, a language model translates it into SCRUM code before the program runs, and SCRUM checks that code. It is kept next to the program, so it runs the same way every time, without asking the AI again.</div></div>

So if you want to become a Master SCRUM programmer, make sure you check it out 😉

Also, being an actual SCRUM programmer looks good on your curriculum!

Feel free to use the badge on your socials:

![](/wp-content/uploads/2023/01/logo_scrum-768x768.webp)

> ## Meet Scrummy!
> 
> **Scrummy** is the official mascot of the SCRUM programming language! This friendly companion represents the approachable and collaborative spirit of SCRUM. With those big eyes and a cheerful smile, Scrummy is here to guide you through your journey of becoming a true SCRUM MASTER PROGRAMMER!

![](/wp-content/uploads/2025/12/ChatGPT-Image-10-dec-2025-23_32_46-768x768.webp)

![](/wp-content/uploads/2025/12/scrummy_christmas-1024x683.webp)

> Since SCRUM is built on top of Java, **Scrummy** and **Duke** (Java’s mascot) are best friends! This friendship symbolizes how SCRUM leverages the power and stability of the Java platform while bringing its own unique, business-friendly syntax to the world of programming. Together, they represent SCRUM’s goal: combining human-friendly intent with a rock-solid execution platform.

![](/wp-content/uploads/2025/12/scrummy_duke-1-768x768.webp)

---

## Additional References

-   [Scrum esolangs](https://esolangs.org/wiki/Scrum)
-   [Done, According to Whom? (2.2)](/blog/done-according-to-whom/)
-   [The Two That Went Missing (2.1)](/blog/the-two-that-went-missing/)
-   [Meet Scrummy: Because Even a Programming Language Needs a Hug](/blog/meet-scrummy-because-even-a-programming-language-needs-a-hug/)
-   [SCRUM Becomes 2!](/blog/scrum-becomes-2/)
-   [SCRUM Programming Language — Release v1.3.0](/blog/scrum-programming-language-release-v1-3-0/)
-   [SCRUM 2.0.0 — Programming by Intent (and a Little Faith)](/blog/scrum-2-0-0-programming-by-intent-and-a-little-faith/)
