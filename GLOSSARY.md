# Glossary

Words for the Sydney talk's on-screen slide copy. The audience is developers who are curious about a software factory and maybe a little intimidated by one. Speaker notes may use the factory's internal terms.

The factory's own vocabulary lives in harlan-agent-kit `packages/harlan-github-agent/GLOSSARY.md`. Where a slide shows a real GitHub capture, its words are frozen and this file follows them.

## Map

| Term | What it is | Owner | Shown as |
| --- | --- | --- | --- |
| Software factory | The whole system: Hogwild, the agents, and the GitHub loop | The talk | "software factory", "factory" |
| Automation | Work the factory starts on a clock, such as the daily check or CI review | Factory (Routine) | "automation", "automations" |
| Review | The factory's adversarial check of one PR head | Factory | "Review" |
| Repair | The separate agent that fixes blocking findings | Factory | "Repair" |
| Finding | One problem Review reports, with an impact score out of 100 | Factory | "finding" |
| Follow-up | A finding at impact 80 or below. It never blocks a merge | Factory | "follow-up" |
| Confidence | The score a READY Review carries, out of 100. Auto merge reads it | Factory | "confidence" |
| Code quality | One corner of the room's trade-off: fewer bugs reach users | The talk | "code quality" |
| Speed | One corner of the room's trade-off: how soon a change ships | The talk | "speed" |
| Money | One corner of the room's trade-off: what the factory costs | The talk | "money" |
| API price | What the factory's usage would cost at API list prices | The talk | "API price" |

## Terms

**Confidence** is a factory unit. Use it only for a Review's score. A slide about being sure of the code says "code quality".

**Automation** is the slide word for a Routine. The file path `.github/routines.yml` stays as it is, because it is a real path.

**Review** and **Repair** keep their capitals on slides. The GitHub captures on screen use them as names.

## Banned

On-screen copy only. Speaker notes are exempt.

| Never | Use instead | Why |
| --- | --- | --- |
| Routine, scheduled routine, scheduled task, scheduled job | automation | One name for clock-started work |
| check-in, daily check-in | daily check | Internal Skill name |
| propose mode | (drop it) | Internal mode name |
| list-price spend | API-price spend | Matches "I refuse to pay API prices" |
| turn | run | Internal unit |
| controller | the factory | Internal component |
| checkout | its own copy | Plain words |
| Confidence (meaning code quality) | code quality | Confidence is the Review score |
| Ship time | speed | One name for the speed corner |

## Open questions

- None.
