---
title: 'Make a chart by asking for the code, not the picture'
summary: 'Ask a model for a short matplotlib script rather than a generated image, so the numbers stay checkable and the chart can be run again.'
category: ai
publishDate: 2027-01-02
seoTitle: 'Ask AI for chart code, not an image'
metaDescription: 'An AI-generated chart image cannot be checked or corrected. Ask for a few lines of matplotlib instead and you keep the numbers and the rerun.'
verification: researched
sources:
  - 'https://matplotlib.org/stable/tutorials/pyplot.html'
  - 'https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.savefig.html'
tags:
  - 'ai'
  - 'charts'
  - 'matplotlib'
  - 'python'
  - 'data'
---
An AI tool hands you a chart as an image. It looks right. You cannot check a single number in it, you cannot fix the axis label, and next month you have to ask again and hope the styling matches. A picture is a dead end.

Ask for the plotting code instead. Then the numbers are in front of you, the chart is a file you can regenerate, and a wrong bar is something you can fix in one line.

## Ask for a script with your numbers written into it

Put the data in the prompt and ask for a script, not a chart.

```text
Write a short matplotlib script that plots these monthly sales as a line:
Jan 42000, Feb 39500, Mar 51000, Apr 47750.
Put the numbers in the script as a list. Label both axes.
Save the chart to a file rather than opening a window.
No explanation, just the code.
```

Two things make this checkable. The numbers sit in the script where you can read them against your source, and the chart comes from the numbers rather than from a model's idea of what a chart looks like.

Reference: [Pyplot tutorial](https://matplotlib.org/stable/tutorials/pyplot.html)

## Read the script before you run it

You do not need to know matplotlib to check a short script, because the useful parts are named after what they do. The tutorial's own smallest example is three lines:

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3, 4])
plt.ylabel('some numbers')
plt.show()
```

`plt.plot` draws the data, `plt.ylabel` sets the label up the side, and `plt.show` opens the window. That is enough to spot the common faults: a list whose values do not match your figures, or an axis label the model invented.

Reference: [Pyplot tutorial](https://matplotlib.org/stable/tutorials/pyplot.html)

## Keep the data in one place the script reads

For anything with more than one series, ask for the values in a single dictionary and the plot drawn from that. Matplotlib supports this directly: pass the object as the `data` keyword argument and refer to its variables by name.

```python
data = {'a': [1, 2, 3, 4], 'b': [10, 12, 9, 14]}
plt.scatter('a', 'b', data=data)
plt.xlabel('entry a')
plt.ylabel('entry b')
plt.show()
```

The tutorial notes this works for structured arrays and for a pandas data frame as well, so the same script can read your spreadsheet later instead of a hand-typed list.

Reference: [Plotting with keyword strings](https://matplotlib.org/stable/tutorials/pyplot.html)

## Save the chart to a file instead of a window

A window is no use in a scheduled job or an email. Ask for the figure to be written to a path.

```python
plt.savefig('sales.png')
```

The first argument is the filename, and it also accepts a path-like object or a binary file object. Which formats are available depends on which drawing backend is in use, so check the documentation rather than assuming a format works.

Reference: [matplotlib.pyplot.savefig](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.savefig.html)

## Expected result

A file of a dozen lines that produces the chart, and a chart whose every number you can trace back to your own data. Change a figure and run it again; the chart updates and nothing else moves.

Keep the script next to the data it plots. The point of asking for code is that next month is one command, not another prompt.
