# Contributing to Tobira

You don't need to write code to help. You can suggest a program, correct an
entry, report a problem, or contribute documentation, translations, and code.

## Suggest a program or correct an entry

Use the [Suggest a Program form](https://github.com/Remiou/tobira/issues/new?template=suggest-program.yml)
to share a scholarship or exchange. Include its name, type, country or region,
study level, language, funding, deadline or application cycle, and an official
program URL. If the official page does not give a fixed deadline, describe the
cycle or say that it varies. Don't include personal information or application
documents.

For an existing entry, [open an issue](https://github.com/Remiou/tobira/issues)
with the program name, the field that needs updating, and an official source
for the correction.

## Report a problem

Check the [open issues](https://github.com/Remiou/tobira/issues) for the same
problem first. If you don't find one, open an issue and describe what you
expected, what happened, and the shortest steps to reproduce it. For a problem
on the site, include the browser and any filters you used.

## Open a pull request

1. Pick a change or an open issue, fork the repository, and create a branch from `main`.
2. Keep the change focused. Program entries live in [data/programs.json](data/programs.json).
   For data changes, use a nonempty JSON array. Each entry must have nonempty
   string values for `name`, `type`, `country`, `level`, `language`, `funding`,
   `deadline`, and `link`. Use an official HTTP or HTTPS link. The
   [validation workflow](.github/workflows/validate-data.yml) checks the structure
   when the data or workflow changes in a PR.
3. Open a pull request against `main`. Describe what changed and how you checked
   it. Link the issue, if there is one, and include the official source for any
   program information you changed.
