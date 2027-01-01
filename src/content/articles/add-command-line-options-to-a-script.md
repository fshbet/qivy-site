---
title: 'Add command-line options to a script'
summary: 'Move the settings out of the top of a Python script and into argparse, so anyone can run it safely without opening the file.'
category: automation
publishDate: 2027-01-01
seoTitle: 'Add command-line options to a script'
metaDescription: 'Use Python''s argparse to give a script real options: positional arguments, values, on/off flags, defaults, types and a help page you get for free.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/argparse.html'
  - 'https://docs.python.org/3/library/argparse.html#argparse.ArgumentParser.add_argument'
  - 'https://docs.python.org/3/library/argparse.html#add-help'
tags:
  - 'python'
  - 'argparse'
  - 'command-line'
  - 'scripting'
---
Your script has a filename near the top that you edit every time you run it, and a `DEBUG = True` you keep forgetting to switch back. Sooner or later you edit the wrong line and run it against the wrong folder. Options on the command line fix that: the settings move out of the file, and the script stops being something only you can run safely.

Python ships with `argparse` for this. Nothing to install.

## Describe the options instead of reading the raw arguments

You could pick values out of `sys.argv` yourself, but then you own the counting, the error messages and the help text. `argparse` takes a description of what the script accepts and does the rest. The documentation's opening example is the whole shape of it:

```python
import argparse

parser = argparse.ArgumentParser(
                    prog='ProgramName',
                    description='What the program does',
                    epilog='Text at the bottom of help')

parser.add_argument('filename')           # positional argument
parser.add_argument('-c', '--count')      # option that takes a value
parser.add_argument('-v', '--verbose',
                    action='store_true')  # on/off flag

args = parser.parse_args()
print(args.filename, args.count, args.verbose)
```

Three kinds of argument appear there. A positional one the user simply types. An option that takes a value, named with a dash and a word. An on/off flag that is either present or absent.

Reference: [argparse — Parser for command-line options, arguments and subcommands](https://docs.python.org/3/library/argparse.html)

## Four settings that cover most scripts

Each of these is a keyword you pass to `add_argument`:

1. `help` is a short description of the argument, shown when the user asks for help. Write one for every argument; it costs a line and saves a question.
2. `type` performs any type-checking and conversion you need, so `type=int` hands your code a whole number rather than text. If the conversion raises `ValueError`, argparse catches it and prints a tidy error.
3. `default` is the value used when the argument is not present on the command line.
4. `required=True` makes an option compulsory. The documentation advises against it where you can avoid it, because users expect options to be optional.

Put together:

```python
parser.add_argument("--rows", type=int, default=100, help="how many rows to read")
parser.add_argument("--out", default="report.csv", help="where to write the result")
parser.add_argument("--debug", action="store_true", help="print each step")
```

`action="store_true"` is the on/off flag: the documentation describes it as storing `True`, with a default of `False` when the option is absent. No value follows it on the command line.

Reference: [The add_argument() method](https://docs.python.org/3/library/argparse.html#argparse.ArgumentParser.add_argument)

## The help page writes itself

You get `-h` and `--help` without adding them. The documentation says an `ArgumentParser` adds that option by default, and that supplying either one prints the parser's help message. Everything you wrote in `help` and `description` appears there.

```
python report.py --help
```

That is also the quickest check that your options are wired up the way you meant.

Reference: [add_help](https://docs.python.org/3/library/argparse.html#add-help)

## Expected result

Running the script with no arguments either works on the defaults or stops with a clear message about what is missing. Running it with `--help` prints a usage line and your descriptions. The settings at the top of the file are gone, and a colleague can run it without opening it.
