---
title: 'Reshape a wide spreadsheet into long rows'
summary: 'Use pandas.melt to turn spreadsheet columns into rows so you can filter, sort and chart every value in one list.'
category: automation
publishDate: 2026-12-30
seoTitle: 'Reshape a wide spreadsheet into long rows with pandas'
metaDescription: 'Turn wide spreadsheet columns into long rows with pandas.melt so each value has its own row and label. Step-by-step with copy-paste code.'
verification: researched
sources:
  - 'https://pandas.pydata.org/docs/reference/api/pandas.melt.html'
tags:
  - 'pandas'
  - 'spreadsheet'
  - 'python'
  - 'automation'
---
A wide spreadsheet puts each category in its own column, such as a separate column for January, February and March. That layout makes it awkward to sort, filter or chart all the values together. Melting stacks those columns into rows so every value sits in one column with its label beside it.

## Turn wide columns into long rows

1. Install pandas if you do not already have it. This command works in PowerShell on Windows, and in Terminal on macOS and Linux.

    ```bash
    pip install pandas
    ```

2. Save your spreadsheet as a CSV file, for example `sales.csv`, with columns like `date`, `region`, `january`, `february` and `march`.

3. Create a file named `reshape.py` and paste this code:

    ```python
    import pandas as pd

    df = pd.read_csv("sales.csv")

    long = pd.melt(
        df,
        id_vars=["date", "region"],
        value_vars=["january", "february", "march"],
        var_name="month",
        value_name="sales",
    )

    long.to_csv("sales_long.csv", index=False)
    ```

`id_vars` are the columns you want to keep exactly as they are. `value_vars` are the columns you want to unpivot into rows. `var_name` names the new column that holds the old column headers, and `value_name` names the new column that holds the cell values.

Think of a wide spreadsheet as separate boxes labelled January, February and March. Melting stacks those boxes into one pile and adds a label to each piece of paper saying which box it came from.

4. Run the script:

    ```bash
    python reshape.py
    ```

If `python` is not recognised in Windows PowerShell, try `py` instead.

Reference: [pandas.melt](https://pandas.pydata.org/docs/reference/api/pandas.melt.html)

## Expected result

A new file called `sales_long.csv` appears next to your script. It contains one row for each original month column, like this:

```
date,region,month,sales
2024-01-01,North,january,1200
2024-01-01,North,february,1500
2024-01-01,North,march,1100
```

You can now sort by month, filter by sales, or plot all months on the same chart without reshaping the data again.
