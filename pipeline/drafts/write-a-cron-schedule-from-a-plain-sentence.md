---
title: 'Write a cron schedule from a plain sentence'
summary: 'Ask a model for the five cron fields with its reasoning, then check each field against the manual page before a nightly job depends on it.'
category: ai
publishDate: 2027-01-02
seoTitle: 'Check an AI-written cron schedule'
metaDescription: 'An AI will write you a cron line in a second, right or wrong. Here is how to check the five fields yourself and catch the day-of-week trap.'
verification: researched
sources:
  - 'https://man7.org/linux/man-pages/man5/crontab.5.html'
  - 'https://man7.org/linux/man-pages/man1/crontab.1.html'
tags:
  - 'cron'
  - 'ai'
  - 'linux'
  - 'scheduling'
  - 'automation'
---
"Run the backup at half past four on the first and fifteenth of every month" is easy to say and easy to get wrong in five numbers. A model will write those five numbers for you in a second. It will also write a confident wrong answer in a second, and a wrong cron line does not fail — it just runs at the wrong time for months.

The fix is not to stop asking. It is to ask in a way you can check.

## Ask for the fields one by one, not just the line

Ask for the schedule and a field-by-field explanation in the same reply, so there is something to compare against the manual.

```text
Write a crontab line for: every weekday at 06:30.
Then list the five fields in order with the value you chose for each
and why. Do not explain what cron is.
```

A bare line gives you nothing to audit. A line plus five labelled values tells you in ten seconds whether the model has put the hour in the minute column.

Reference: [crontab(5) - Linux manual page](https://man7.org/linux/man-pages/man5/crontab.5.html)

## Check the order and the ranges yourself

The five time and date fields come in a fixed order, with these ranges:

| Position | Field | Allowed values |
|---|---|---|
| 1 | minute | 0-59 |
| 2 | hour | 0-23 |
| 3 | day of month | 1-31 |
| 4 | month | 1-12, or names |
| 5 | day of week | 0-7, where 0 and 7 are both Sunday, or names |

An asterisk in a field always stands for "first to last", so it matches every value that field allows. Sunday being both 0 and 7 is the detail worth remembering: a model that writes 7 is not wrong, and neither is one that writes 0.

Reference: [crontab(5) - Linux manual page](https://man7.org/linux/man-pages/man5/crontab.5.html)

## Watch the day-of-month and day-of-week trap

This is the mistake worth hunting for. When both day fields are restricted — neither is an asterisk — the command runs when **either** one matches, not when both do. The manual's own example is:

```text
30 4 1,15 * 5
```

That runs at 4:30 in the morning on the 1st and the 15th of each month, **and** at 4:30 every Friday. Asking for "the first Friday of the month" and accepting a line like this gives a job that fires far more often than intended.

Reference: [crontab(5) - Linux manual page](https://man7.org/linux/man-pages/man5/crontab.5.html)

## Use a nickname when one fits

For the common schedules there are named shortcuts that replace all five fields and start with an at sign: `@yearly`, `@annually`, `@monthly`, `@weekly`, `@daily`, `@hourly` and `@reboot`. The manual gives `@daily` as the equivalent of `0 0 * * *`, and `@reboot` runs once after a reboot. A nickname cannot have its fields in the wrong order, which is the whole argument for using one.

Reference: [crontab(5) - Linux manual page](https://man7.org/linux/man-pages/man5/crontab.5.html)

## Install it and read it back

Edit the crontab with the first command and print it with the second. Editing installs the modified crontab automatically when the editor exits.

```bash
crontab -e
crontab -l
```

Reading it back is the last check: what you see is what is actually installed, not what the model said it wrote.

Reference: [crontab(1) - Linux manual page](https://man7.org/linux/man-pages/man1/crontab.1.html)

## Expected result

A schedule you can defend field by field, and a printed crontab that matches the sentence you started from. Neither command exists on Windows; use Task Scheduler there instead.
