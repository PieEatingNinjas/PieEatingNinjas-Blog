---
title: "Maybe Software Architecture Matters More in the Age of Coding Agents"
description: "Coding agents keep getting better, so does software architecture still matter? A conversation with colleagues changed my mind about bounded contexts and clear boundaries."
heroImage: "/assets/2026-12-20-agents-architecture.webp"
pubDate: "2026-12-20"
categories: ["ai", "architecture"]
tags: ["DDD", "coding agents"]
---

For quite some time, I've been thinking that software architecture might become less relevant as coding agents become increasingly capable.

After all, a lot of what we do as software architects is structure complexity for humans. We introduce layers, abstractions, boundaries and patterns to make software easier to understand, maintain and extend.

But do machines really need all that?

If an agent can understand an entire codebase, implement a feature, fix a bug and even refactor large parts of an application, does it really matter whether the underlying architecture follows Clean Architecture, Domain-Driven Design or something else entirely?

A few days ago, I had an interesting discussion with some colleagues about exactly this. I've been thinking about it ever since, and I think my perspective has changed quite a bit.

## Agents need structure too

I've been practising Domain-Driven Design for a couple of years now. One of its core concepts, bounded contexts, suddenly started to make a lot more sense to me in the context of AI coding agents.

A bounded context gives you a clear boundary around a particular domain. It defines its own model, language, responsibilities and rules.

Traditionally, we do this to make life easier for us as engineers: less to keep in our heads, clearer responsibilities and fewer surprises. But why wouldn't the same principles benefit coding agents?

Another core DDD concept is the ubiquitous language: within a bounded context, every term has one clear, unambiguous meaning, shared by the business and the code. For us, it avoids misunderstandings between developers and domain experts. For an agent, it removes guesswork. If "Customer" means something different in Billing than in Orders, an agent that sees both without boundaries has to guess which meaning applies. Within a context, the language in the code is the language of the domain.

Imagine asking an agent to fix a bug in your billing domain. Wouldn't it be much more efficient if it only needed to understand the billing context, its business rules and the contracts it has with other parts of the application?

Instead of navigating an entire codebase, potentially full of unrelated business logic, it can focus on a much smaller and more relevant part of the system.

This could mean less irrelevant context, fewer assumptions, fewer unnecessary changes and potentially a lower risk of introducing regressions.

And there's another interesting aspect: clear boundaries make it easier to let multiple agents work on different parts of an application without constantly stepping on each other's toes.

## Architecture as a tool for agents

Perhaps this is where my thinking has shifted the most.

I've always considered architecture primarily a tool to help developers manage complexity. I'm starting to think it might become just as important as a way to guide and constrain autonomous coding agents.

DDD, bounded contexts, a ubiquitous language, clear module boundaries and explicit contracts could provide exactly the structure agents need to work more independently and reliably.

That doesn't mean we should start introducing abstractions and layers everywhere. Quite the opposite.

I'm still convinced that unnecessary abstraction and over-engineering are bad ideas. Adding complexity just for the sake of following an architectural pattern won't magically make agents better.

The goal should be to introduce meaningful boundaries, not more complexity.

## And that's why conversations matter

What's interesting to me is that a single conversation with colleagues can make you reconsider something you thought you had figured out.

And I think that's more important than ever right now.

Everything is moving incredibly fast in the age of AI. New tools, new approaches, new ways of building software. It's becoming almost impossible to keep up with everything, let alone fully understand the implications of every new development.

That's exactly why I believe we need to keep having these conversations. Share ideas, challenge each other's assumptions and learn from one another. We're all navigating this shift together, and we'll probably get much further by learning from each other than by trying to figure everything out on our own.

I went into that discussion fairly convinced that software architecture would gradually become less important. I didn't walk away with a completely different opinion because someone proved me wrong. Rather, they made me look at the problem from a different angle.

And that's the beauty of these discussions. Not to defend our own opinions or prove we're right, but to challenge our assumptions and be open to changing our minds.

I'm still exploring this idea, and I don't think there's a definitive answer yet.

But perhaps the future of software architecture isn't about making code easier for humans to understand. Perhaps it's also about making it easier for agents to work on safely and independently.

What do you think? Will software architecture become less relevant as coding agents improve, or will it become even more important?
