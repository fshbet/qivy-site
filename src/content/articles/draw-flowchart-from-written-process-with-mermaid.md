---
title: 'Draw a flowchart from a written process with Mermaid'
summary: 'Turn a written process into a Mermaid flowchart with labelled boxes, arrows, and yes-or-no decisions.'
category: ai
publishDate: 2026-12-30
seoTitle: 'Draw a flowchart from a written process with Mermaid'
metaDescription: 'Learn how to convert a written process into a Mermaid flowchart using nodes, edges, and decision diamonds.'
verification: researched
sources:
  - 'https://mermaid.js.org/syntax/flowchart.html'
  - 'https://mermaid.live/'
tags:
  - 'mermaid'
  - 'flowchart'
  - 'diagrams'
  - 'documentation'
---
You have a written process, such as a refund policy or a checkout flow, but reading it takes time. A flowchart turns those steps into labelled boxes and arrows that anyone can follow at a glance.

## Write your process as a list of steps
Break the text into steps and decisions. Each step becomes a box. Each arrow shows what happens next.

Think of it like the numbered instructions on a flat-pack furniture sheet, but with boxes and arrows instead of just numbers.

1. Open the Mermaid live editor at mermaid.live.
2. Start your diagram with `flowchart TD`. The letters TD mean the chart flows from top to bottom.
3. Give each step an ID and text inside square brackets. For example: `A[Start]`.
4. Join steps with an arrow: `A --> B`.

Reference: [Flowchart syntax](https://mermaid.js.org/syntax/flowchart.html)

## Add decisions and branches
A decision is a yes-or-no question. In Mermaid, write the question inside curly braces. This draws a diamond shape instead of a rectangle.

1. Write the question inside curly braces: `C{Paid?}`.
2. Draw two arrows out of it. One for yes and one for no: `C -->|Yes| D` and `C -->|No| E`.
3. Put the label inside pipes, like `|Yes|`.

Reference: [Flowchart syntax](https://mermaid.js.org/syntax/flowchart.html)

## Turn a written process into Mermaid code
Take this short process: "If the customer asks for a refund, check if it is within 30 days. If yes, refund the money. If no, ask for a receipt."

Paste this into the editor:

```mermaid
flowchart TD
    A[Customer asks for a refund] --> B{Within 30 days?}
    B -->|Yes| C[Issue refund]
    B -->|No| D[Ask for receipt]
    D --> E{Receipt valid?}
    E -->|Yes| C
    E -->|No| F[Decline refund]
```

Reference: [Flowchart syntax](https://mermaid.js.org/syntax/flowchart.html)

## Expected result
You should see six boxes connected by arrows. "Within 30 days?" appears in a diamond. The Yes arrow leads to Issue refund. The No arrow leads to Ask for receipt.

## Save or share the diagram
Copy the code into a file ending in `.mmd` or into any Markdown document that renders Mermaid. You can then paste it into team documentation, a ticket, or a project README.

Reference: [Flowchart syntax](https://mermaid.js.org/syntax/flowchart.html)
