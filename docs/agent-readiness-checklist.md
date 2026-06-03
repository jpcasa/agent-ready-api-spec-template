# Agent-Readiness Checklist

Use this checklist before publishing API docs, a Postman collection, or an OpenAPI spec that AI agents may consume.

## Metadata

- [ ] Every operation has a stable `operationId`.
- [ ] Every operation has a clear `summary`.
- [ ] Every operation has a useful `description`.
- [ ] Parameters explain what they mean and when to use them.
- [ ] Operations are grouped with tags.
- [ ] Tags include descriptions.

## Errors

- [ ] Every operation defines relevant 4xx responses.
- [ ] Every operation defines 5xx behavior.
- [ ] 429 rate-limit behavior is documented.
- [ ] Error schemas include a machine-readable `code`.
- [ ] Error schemas include a human-readable `message`.
- [ ] Error schemas include retry guidance.
- [ ] Error examples are realistic.

## Introspection

- [ ] Parameters have explicit types.
- [ ] Required fields are marked.
- [ ] Enums are used for constrained values.
- [ ] Date strings use `format: date-time`.
- [ ] Request body examples are included.
- [ ] Response body examples are included.

## Naming

- [ ] Paths use consistent casing.
- [ ] Resource paths use nouns, not verbs.
- [ ] HTTP methods match semantics.
- [ ] Resource names use consistent pluralization.
- [ ] Public property names avoid unexplained abbreviations.
- [ ] Operation IDs are action-specific.

## Predictability

- [ ] All success responses have schemas.
- [ ] List endpoints document pagination.
- [ ] Response envelopes are consistent.
- [ ] IDs follow a consistent pattern.
- [ ] Nullable fields are explicitly marked.
- [ ] Timestamp formats are consistent.

## Documentation

- [ ] Authentication is documented in `securitySchemes`.
- [ ] Endpoint auth requirements are clear.
- [ ] Rate limits are documented.
- [ ] External docs, support, and terms links exist.
- [ ] The API overview explains the domain and workflow.

## Performance

- [ ] Rate limit headers are documented.
- [ ] Retry headers are documented for 429/503 responses.
- [ ] Cache headers are documented where relevant.
- [ ] Bulk or async patterns exist for high-volume workflows.
- [ ] Expensive endpoints explain expected latency.

## Discoverability

- [ ] OpenAPI 3.0+ is used.
- [ ] Server URLs are defined.
- [ ] Production and staging environments are documented.
- [ ] API versioning is explicit.
- [ ] A health check endpoint exists.

