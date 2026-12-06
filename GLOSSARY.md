# Glossary

Words for the Sydney talk's on-screen slide copy. The audience is developers who are curious about a software factory and maybe a little intimidated by one. Speaker notes may use the factory's internal terms.

The factory's own vocabulary lives in two places: harlan-agent-kit `packages/harlan-github-agent/GLOSSARY.md` (v1 historical fleet service) and `pulld/GLOSSARY.md` (live OSS factory). Where a slide shows a real GitHub capture, its words are frozen and this file follows them.

## Map

| Term | What it is | Owner | Shown as |
| --- | --- | --- | --- |
| Software factory | The whole system: Hogwild, the agents, and the GitHub loop | The talk | "software factory", "factory" |
| Scheduled job | Work the factory starts on a clock, such as the daily check or CI review | Factory (v1 Routine) | "scheduled job" |
| Automation | Code-first check in `automations.yml@v0` returning `null`, `{ closeStateIssue: true }`, or `{ prompt, context }` | Factory (`pulld`) | "automation", "automations" |
| Review | The factory's adversarial check of one PR head | Factory | "Review" |
| Repair | The separate agent that fixes blocking findings | Factory | "Repair" |
| Finding | One problem Review reports. v1 scored impact 0–100; live `pulld@0.11.0` blocks on `critical >= 75%` or `high >= 80%` | Factory | "finding" |
| Follow-up | Non-blocking finding. v1: impact 80 or below; live `pulld@0.11.0`: non-low 60–79% folded in `<details>` follow-ups | Factory | "follow-up" |
| Value (V0–V100) | Worth 0–5 mapped to a 20-step merge priority badge on canonical comments | Factory (`pulld`) | "Value", "V0–V100" |
| Ease (E0–E5) | Implementation ease with a deterministic risk floor and Delicate gate | Factory (`pulld`) | "Ease", "E0–E5" |
| Confidence | Review readiness score (0–100). v1: READY Review badge read by auto-merge; live `pulld@0.11.0`: internal `confidence` and `ease` gate `fastMerge` while canonical comments show `V0–V100` | Factory | "confidence" |
| Code quality | One corner of the room's trade-off: fewer bugs reach users | The talk | "code quality" |
| Speed | One corner of the room's trade-off: how soon a change ships | The talk | "speed" |
| Money | One corner of the room's trade-off: what the factory costs | The talk | "money" |
| API price | What the factory's usage would cost at API list prices | The talk | "API price" |

## Terms

**Automation** is a code-first check in `automations.yml@v0`. Each check returns `null` (zero tokens), `{ closeStateIssue: true }`, or `{ prompt, context }` to wake an agent.

**Value (V0–V100)** maps Worth (0–5) to a 20-step merge priority badge on canonical comments. **Ease (E0–E5)** combines scoring with a deterministic risk floor and Delicate gate.

**Confidence** is a factory unit. Use it only for a Review's score. In historical v1 captures, a READY Review showed confidence out of 100 for auto-merge. In live `pulld@0.11.0`, internal `confidence` and `ease` gate `fastMerge`, while canonical comments display the `V0–V100` Value badge. A slide about being sure of the code says "code quality".

**Scheduled job** is the slide word for a v1 Routine. The historical v1 file path `.github/routines.yml` stays as it is when citing v1 captures, because it is a real path.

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
