# Gatekeeper — Acceptance Tests for Decentralized AI

> Don’t pay for tokens. Pay for answers that pass your acceptance contract.

Gatekeeper routes a task across Bittensor subnet models (Chutes SN64), checks
every answer against deterministic acceptance gates and web evidence
(Desearch SN22), rejects failures, and returns the cheapest **accepted**
output with a full audit trail. “Accepted against your contract” — never
“guaranteed true”.

Built for the 2026 Bittensor Global Hackathon, Track 3 (Build with Bittensor
Subnets). **Status: published MVP.**

- **Live app:** https://agungwidodo42.github.io/gatekeeper/
- **Repository:** https://github.com/agungwidodo42/gatekeeper

Live BYOK mode is implemented but not yet verified with a real key/balance.

![Gatekeeper overview](screenshots/gatekeeper-overview.svg)

## Run locally
```bash
npm run serve   # http://localhost:4173
npm test        # engine tests
```
No build step, no backend, no keys in the repo.

## What works today
- **Sample replay (labelled simulated)** — 3 scenarios: supplier due
  diligence, manufacturing defect brief, planted false claim. Cheap model’s
  fake citation is rejected; next model passes.
- **Acceptance gates** — schema/length, required fields, citation presence,
  citation must come from the evidence set, allowed domains, numeric
  tolerance, freshness, forbidden terms, prompt-injection/key-exfiltration,
  required entities.
- **Routing policies** — Cheapest Accepted / Balanced / Strict, early stop,
  guarded budget cap (live: preflight reserve, capped output tokens, skip-before-spending), cost per accepted answer including rejected attempts
  and search, vs always-premium.
- **Mutation Lab** — 18 mutants per scenario (fake citation, manipulated
  number, stale/future date, missing field/entity, no citation, forbidden
  guarantee, injection, wrong domain, empty, truncated, plus six patterns
  from external review: wrong number with the right number parked elsewhere,
  stale date with a fresh date appended, self-negating answer, keyword
  stuffing, repeated field with a conflicting value, stale non-ISO date
  with a fresh ISO date appended). Sample result: **18/18 caught in all 3 scenarios**. Numeric
  values must sit in their own labelled field with no conflicting candidate
  beside them, and every cited date (ISO or month-name) must be inside the freshness window;
  ambiguous slash/dash numeric dates fail openly instead of being ignored.
- **Benchmark** — 36 deterministic sample runs (9 unique scenario × policy
  combinations repeated 4×): acceptance, false accepts computed from 54
  mutants, median latency, avg cost/accepted vs premium.
  Sample benchmark only — live numbers are never mixed in.
- **Run dashboard & transparency** — PASS/FAIL counts, rejection rate,
  cost per accepted answer, average latency, gate score, failed criteria,
  criterion-level evidence, and evidence links for every attempt.
- **Model comparison (sample)** — acceptance rate, deterministic gate
  accuracy, average latency, and average cost across the 3 sample scenarios.
  Gate accuracy is criteria passed/checked, not a factual-truth claim.
- **60-second onboarding** — sample vs live BYOK is labelled up front.
- **Evidence pack export** — Markdown audit trail, no API keys.
- **Live BYOK adapters** — Desearch `POST https://api.desearch.ai/search`
  (Authorization: your key) for evidence; Chutes OpenAI-compatible
  `POST https://llm.chutes.ai/v1/chat/completions` (Bearer key) for up to 3
  models. Keys live in page memory only. Errors are shown honestly; there is
  **no silent fallback to sample data**.

## Judge quickstart (<3 minutes, no key)
1. Read **Start here**, then **Run sample replay** (fake citation rejected first).
2. **Mutation Lab** → 18/18 caught.
3. **Benchmark** → cost per accepted vs always-premium.
4. Export the evidence pack.
With keys: paste Chutes + Desearch keys and model IDs from
`llm.chutes.ai/v1/models`, Test connection, Run live.

## Why Bittensor / differentiation
| | Generic LLM router | Eval/observability | Gatekeeper |
|---|---|---|---|
| Optimizes | price/latency | post-hoc scoring | **accepted output** |
| Rejects + reroutes | rarely | no | **yes, by contract** |
| Evidence citations | no | partial | **Desearch SN22 evidence set** |
| Cost metric | per token | per trace | **per accepted answer incl. failures** |
| Subnet-native | no | no | **SN64 + SN22** |

Mechanism: providers compete → contract measures → failures rejected →
cheapest passing answer wins → all attempt costs counted. Earn acceptance,
not tokens.

## Economics (sample)
Sample cost/accepted ≈ $0.008–0.009 vs always-premium $0.017–0.021.
Planned pricing: per accepted output + template packs; margin from routing
spread. Routing can be more expensive when cheap models fail often — the
ledger shows that honestly.

## Privacy & safety
Sample data is fictional. Live keys never leave browser memory except to
Chutes/Desearch. Do not enter confidential company data. Web evidence is
treated as data, not instructions; citations outside the evidence set are
rejected.

## Roadmap
Live verification with real BYOK balance → user validation (3–5 agent
builders) → API/SDK → provider reputation by acceptance rate → payment per
accepted output.

## License
MIT — see [LICENSE](LICENSE).
