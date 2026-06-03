# Side Effects And Safety

Agent-ready APIs must make side effects explicit. Humans infer risk from product context. Agents need it written down.

## Side Effect Levels

| Level | Meaning | Examples | Agent behavior |
| --- | --- | --- | --- |
| Read-only | No persistent change | list, get, search | Safe to call when authenticated |
| Reversible write | Persistent but easy to undo | create draft, update label | Confirm when context is ambiguous |
| Risky write | Could affect users, billing, or public state | send email, publish page, archive record | Require explicit confirmation |
| Irreversible | Cannot be fully undone | delete account, charge payment, erase data | Require explicit confirmation and strong safeguards |

## Documentation Pattern

For every endpoint with side effects, include:

- What changes.
- Who or what is affected.
- Whether the action is reversible.
- Whether the endpoint triggers external communication.
- Whether the endpoint affects billing, permissions, production data, or public content.
- What confirmation the agent should request before calling it.

## Example Description

```yaml
description: >
  Archives a project and hides it from active project lists. This is a
  persistent side effect. Agents should ask for confirmation before
  calling this operation in a production environment.
```

## Safety Checklist

- [ ] Destructive endpoints are not disguised as ordinary updates.
- [ ] Side effects are stated in endpoint descriptions.
- [ ] Examples use safe test resources.
- [ ] Production and staging servers are clearly separated.
- [ ] Idempotency is documented for retryable writes.
- [ ] Agents have enough response data to verify what changed.

