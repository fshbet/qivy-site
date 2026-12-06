---
title: 'Keep an AI coding model from renaming your variables'
summary: 'Tell your coding assistant to preserve variable names with a simple rule at the top of your prompt.'
category: ai
publishDate: 2026-12-06
seoTitle: 'Keep AI from renaming your variables'
metaDescription: 'Stop an AI coding assistant from renaming your variables. Use a standing instruction and check the diff before you accept code.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/chat-completions'
  - 'https://docs.anthropic.com/claude/docs/system-prompts'
tags:
  - 'ai'
  - 'prompting'
  - 'coding-assistant'
  - 'variables'
---
You paste a small function into an AI coding assistant and ask for a fix. It rewrites the whole function and renames every variable. customerName becomes a. orderTotal becomes b. The diff is hard to read and your team cannot review it.

A diff shows only the lines that changed, like a list of edits.

## Tell the model to keep every name

Start your message with one rule. Put it at the top, not the end.

Do not rename any variables, functions, or parameters. Keep every name exactly as it is. Only change the logic I asked for.

Show the model what you mean. Paste a short "before" snippet and an "after" snippet. Change only the logic in the after snippet. Keep every name identical. The model copies the pattern.

Ask for only the changed lines, or the full file with everything else untouched. Less output means fewer accidental renames.

Comparison: it is like asking a proofreader to fix one spelling mistake without retyping the whole letter.

Reference: [System message](https://platform.openai.com/docs/guides/chat-completions)

## Save the rule as a standing instruction

Many AI coding tools let you save a standing instruction for every chat. It may be called a system prompt, custom instruction, or project rule. Add the same sentence there: keep all variable names unchanged.

You do not have to repeat it in every message.

Comparison: it is like a sticky note on your screen that says "do not rename variables" so you never forget.

Reference: [System prompts](https://docs.anthropic.com/claude/docs/system-prompts)

## Check the diff before you accept

Look at the diff before you accept anything. Find every name that changed. If the model renamed customerName to x, paste its answer back and say:

You renamed customerName to x. Restore the original names and send back only the corrected lines.

### Expected result

The code keeps every variable, function, and parameter name exactly as in your original file. Only the logic you asked for changes.
