---
title: 'Give each Python project its own environment'
summary: 'Create a virtual environment per project, switch it on in any shell, prove you are inside it, and record what it contains.'
category: automation
publishDate: 2027-01-01
seoTitle: 'Give each Python project its own venv'
metaDescription: 'Stop one project''s packages breaking another: create a virtual environment with venv, activate it on any shell, and save a requirements file.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/venv.html#creating-virtual-environments'
  - 'https://docs.python.org/3/library/venv.html#how-venvs-work'
  - 'https://pip.pypa.io/en/stable/cli/pip_freeze/'
tags:
  - 'python'
  - 'venv'
  - 'virtual-environment'
  - 'pip'
---
One project needs an old version of a library. Another needs the newest one. Install both into the one Python on your machine and the second install quietly breaks the first, usually weeks later and never while you are looking. A virtual environment fixes this by giving each project its own private copy of the packages it needs.

Think of it as a separate toolbox per job, rather than one drawer everything gets thrown into.

## Create the environment inside the project folder

Open a terminal in the project folder and run:

```
python -m venv .venv
```

On Windows the documentation writes the same thing with a path:

```
python -m venv C:\path\to\new\virtual\environment
```

That builds the folder, writes a `pyvenv.cfg` file inside it pointing at the Python it was made from, and adds a `bin` directory, or `Scripts` on Windows, plus a `site-packages` directory where installed packages will live. Unless you pass `--without-pip`, pip is installed into the environment as well. Pointing the command at a folder that already exists re-uses it rather than complaining.

Reference: [Creating virtual environments](https://docs.python.org/3/library/venv.html#creating-virtual-environments)

## Switch it on

Activating puts the environment's own programs ahead of the system ones, so `python` and `pip` mean the copies inside the project. Pick the line for your shell:

```
source .venv/bin/activate
```

```
PS C:\> .venv\Scripts\Activate.ps1
```

```
C:\> .venv\Scripts\activate.bat
```

The first is bash or zsh, the second Windows PowerShell, the third the old `cmd.exe`. Type `deactivate` to switch it off again. Activation is a convenience rather than a requirement: the documentation notes you can instead give the full path to the environment's interpreter every time you run Python.

Reference: [How venvs work](https://docs.python.org/3/library/venv.html#how-venvs-work)

## Prove you are actually inside it

A prompt that looks right is not proof. Ask Python directly:

```
python -c "import sys; print(sys.prefix != sys.base_prefix)"
```

`True` means you are in an environment. The documentation says checking `sys.prefix != sys.base_prefix` is sufficient to tell, and warns that the `VIRTUAL_ENV` variable set during activation cannot be relied on for the same question.

Reference: [How venvs work](https://docs.python.org/3/library/venv.html#how-venvs-work)

## Write down what went into it

An environment folder is not something to copy to another machine or to commit. The documentation is blunt about it: environments are inherently non-portable, and if one has to move, recreate it at the new location and delete the old one. What you keep instead is the list of what is in it.

```
python -m pip freeze > requirements.txt
```

Commit that file. On the next machine, create a fresh environment and install from it.

Reference: [pip freeze](https://pip.pypa.io/en/stable/cli/pip_freeze/)

## Expected result

A `.venv` folder sits inside the project and is listed in `.gitignore`. After activating, the check above prints `True`, and anything you install lands in that folder rather than in the system Python. Delete the folder and the project is untouched; recreate it from `requirements.txt` in one command.
