---
id: ai-agent-factory
translationKey: ai-agent-factory
title: "Your agent factory is architectural garbage"
blogKind: note
date: 2026-12-15
draft: false
summary: "What breaks when you mistake agent autonomy for an engineering achievement."
projects: []
threads: [ai-knowledge-work]
tags: [ai]
artifacts:
  - id: ai-agent-factory-correlated-errors
    kind: image
    src: /images/notes/ai-agent-factory/en-correlated-errors.webp
    caption: >-
      On one dataset, the models gave the same wrong answer 60% of the time when both got it wrong. [Kim et al., Correlated Errors in Large Language Models](https://proceedings.mlr.press/v267/kim25e.html).
  - id: ai-agent-factory-token-overhead
    kind: image
    src: /images/notes/ai-agent-factory/en-token-overhead.webp
    caption: >-
      In Anthropic's tests, multi-agent implementations typically used three to ten times as many tokens on comparable tasks. [Anthropic, Building multi-agent systems](https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them).
---

AI-first! AI-native! A virtual office! Nonsense.

You built a distributed system out of components that don't behave consistently, put them in charge of checking each other's work, and called the absence of outside oversight an engineering achievement.

That's architectural garbage.

A language model doesn't have a stable engineering judgment of its own. Type “you're the architect” and you still don't have an architect. You've changed the distribution it samples from.

Hand the output to the next agent and the first one's drift becomes part of the second one's context. A few hops later, the whole system can agree with itself and have nothing to do with the problem you started with.

The more unknowns in the problem, the more room there is for this bullshit.

“But we use different models! Independent experts!”

You put different jackets on the same statistics. Different weights don't make errors independent. A bunch of models agreeing doesn't prove the answer is right.

![On one dataset, the models gave the same wrong answer in 60% of cases where both got it wrong.](/images/notes/ai-agent-factory/en-correlated-errors.webp)

In a mature system, implementation is relatively easy to automate. Someone has already worked out what counts as a correct implementation. In a new system, working that out is often most of the job.

“We automate everything we can verify.”

Who the fuck decided what needed verifying?

Ten thousand tests for a fundamentally wrong domain model. You ship a product that solves the wrong problem, or one nobody needs at all. CI's green, though. Pop the champagne!

Good engineering reduces uncertainty. You investigate, model the problem, establish invariants, delegate the work you can define, and escalate what you still don't know.

You delegate the unknown and call the absence of questions autonomy.

Now look at the economics of this circus. Rebuilding context, summarizing it, coordinating handoffs, running review after review, cleaning up after earlier outputs. You're paying to recreate the organizational inefficiency you designed into the system.

You managed to port the worst parts of corporate bureaucracy to compute infrastructure. Now every meeting is billed by the token.

![On comparable tasks, multi-agent implementations typically used three to ten times as many tokens as a single agent.](/images/notes/ai-agent-factory/en-token-overhead.webp)

Autonomy is a property of the tool. Correctness is a system requirement. The economics have to justify using the tool in the first place.

You've demonstrated the first.

Where the hell are the other two?
