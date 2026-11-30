# Contributing

Thanks for helping. The one rule of this project: **every rule must trace back to a published standard or regulation**. No guessed formats.

## Good first contributions
- More ISO 3166-1 country codes in `KNOWN_COUNTRIES` (`src/microchip.ts`), with the code from the standard.
- Passport labels in more languages (Annex II of Implementing Regulation (EU) 2021/963), with the Annex reference.
- Test cases from real documents, **anonymised**.

## Workflow
```bash
npm install
npm test
npm run build
```
Open an issue first for anything that changes validation behaviour. Rejecting a valid number is considered worse than accepting an unlikely one, so changes that make validation stricter need a source.
