---
title: 'Generate sample customers so real ones stay private'
summary: 'Build a repeatable list of fake customers with Faker instead of copying live records into a test database, a demo or a prompt.'
category: ai
publishDate: 2027-01-02
seoTitle: 'Make fake customer data with Faker'
metaDescription: 'Testing with real customer records spreads personal data into places it should not reach. Generate a believable fake list with Faker instead.'
verification: researched
sources:
  - 'https://faker.readthedocs.io/en/master/'
  - 'https://faker.readthedocs.io/en/master/locales/en_IN.html'
  - 'https://docs.python.org/3/library/csv.html'
tags:
  - 'python'
  - 'privacy'
  - 'testing'
  - 'faker'
  - 'data'
---
The test database has a copy of the real customer table in it. So does the demo account, the screenshot in the slide deck, and the prompt someone pasted into a chatbot last Tuesday. None of that was a decision. It happened because real data was the easiest thing to hand.

Fake data is nearly as easy, and a row that belongs to nobody cannot leak.

## Install Faker and make one fake person

Faker is a Python library that produces believable fake values — names, addresses, phone numbers, company names — one call at a time.

```bash
pip install Faker
```

```python
from faker import Faker

fake = Faker()

print(fake.name())
print(fake.address())
print(fake.email())
```

Each call returns a different value, so a loop gives you as many rows as you ask for.

Reference: [Welcome to Faker's documentation!](https://faker.readthedocs.io/en/master/)

## Use an Indian locale so the names fit your users

Leave the locale out and you get `en_US`, the documented default, so a test list of "Smith" and "Johnson" tells you nothing about how your form handles the names it will really see. Pass a locale code and the data is localised instead.

```python
fake = Faker("en_IN")
```

The locale page for `en_IN` lists what that locale provides, including `name`, `address`, `email` and `phone_number`. Where a locale has no localised version of a generator, Faker falls back to `en_US` for that one. A list such as `Faker(["en_IN", "en_US"])` is accepted too, and draws values from several locales in one generator.

Reference: [Locale en_IN](https://faker.readthedocs.io/en/master/locales/en_IN.html)

## Fix the seed so the same rows come back tomorrow

Random data makes a failing test hard to repeat. Seeding fixes that: the same calls in the same order then produce the same values.

```python
from faker import Faker

Faker.seed(0)
fake = Faker("en_IN")
```

The documentation notes the guarantee holds for the same methods with the same version of Faker, so a test that depends on exact output should pin the Faker version down to the patch number. `Faker.seed` sets the shared generator; `seed_instance` seeds one generator on its own.

Reference: [Welcome to Faker's documentation!](https://faker.readthedocs.io/en/master/)

## Keep the values that must not repeat unique

Email addresses and account references usually have a uniqueness rule behind them, and random generation will eventually hand you the same one twice. Ask for uniqueness explicitly through the `unique` attribute.

```python
addresses = [fake.unique.email() for _ in range(200)]
```

Values from that attribute are guaranteed unique for the instance. Ask for more than the pool can supply and it raises `UniquenessException` rather than repeating itself, and `fake.unique.clear()` forgets what it has already produced.

Reference: [Welcome to Faker's documentation!](https://faker.readthedocs.io/en/master/)

## Write the rows out as a CSV

A file of fake customers can be loaded anywhere the real one was.

```python
import csv

from faker import Faker

Faker.seed(0)
fake = Faker("en_IN")
fields = ["name", "email", "phone"]

with open("customers.csv", "w", newline="", encoding="utf-8") as handle:
    writer = csv.DictWriter(handle, fieldnames=fields)
    writer.writeheader()
    for _ in range(200):
        writer.writerow({
            "name": fake.name(),
            "email": fake.unique.email(),
            "phone": fake.phone_number(),
        })
```

`csv.DictWriter` maps each dictionary onto an output row in the order given by `fieldnames`, which is a required argument here, and `writeheader` writes that column row first. Open the file with `newline=""` as the documentation asks.

Reference: [csv — CSV file reading and writing](https://docs.python.org/3/library/csv.html)

## Expected result

A 200-row CSV with plausible Indian names, addresses and phone numbers, identical every time the script runs, and containing not one real person. Load it into the test database and delete the copy of the live table.
