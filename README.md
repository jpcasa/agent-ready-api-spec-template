# Agent-Ready API Spec Template

An OpenAPI and Postman starter template for APIs that AI agents can discover, call, and recover from safely.

Most API specs are written for humans who already understand the product. Agent-ready specs need more explicit structure: stable operation IDs, clear side effects, examples, typed errors, pagination, auth, rate limits, and retry guidance.

## What Is Included

- `openapi.yaml`: OpenAPI 3.1 starter for a small Projects API.
- `postman/agent-ready-api-template.postman_collection.json`: Postman collection with matching requests and tests.
- `docs/agent-readiness-checklist.md`: Review checklist organized by agent-readiness pillars.
- `docs/side-effects-and-safety.md`: Guidance for destructive actions, external messages, and irreversible operations.
- `scripts/check.mjs`: Dependency-free sanity checker for key template files.

## Agent-Ready Principles

This template is organized around eight API readiness areas:

1. **Metadata**: operation IDs, summaries, descriptions, tags.
2. **Errors**: structured machine-readable errors and recovery hints.
3. **Introspection**: typed parameters, required fields, enums, examples.
4. **Naming**: predictable paths, resource nouns, consistent casing.
5. **Predictability**: response schemas, pagination, ISO dates, IDs.
6. **Documentation**: auth, rate limits, links, contact info.
7. **Performance**: rate limit headers, caching, bulk or async patterns.
8. **Discoverability**: OpenAPI 3+, server URLs, health checks, environments.

## Quick Start

Clone the repo:

```bash
git clone https://github.com/jpcasa/agent-ready-api-spec-template.git
cd agent-ready-api-spec-template
npm install
npm run check
```

There are no runtime dependencies.

## How To Use This Template

1. Replace the sample Projects API with your real domain.
2. Keep `operationId` values stable and action-specific.
3. Document auth in `components.securitySchemes`.
4. Add request and response examples for every important operation.
5. Use the shared `Error` schema for 4xx, 429, and 5xx responses.
6. Label side effects clearly in endpoint descriptions.
7. Mirror the most important OpenAPI examples in the Postman collection.
8. Run `npm run check` before committing.

## Naming Guidance

Prefer:

- `GET /projects`
- `POST /projects`
- `GET /projects/{projectId}`
- `PATCH /projects/{projectId}`
- `POST /projects/{projectId}/archive`

Avoid:

- `/getProjects`
- `/project_update`
- `/doArchive`
- Mixed casing or pluralization

## Error Shape

Agents recover better when errors are predictable:

```json
{
  "error": {
    "code": "validation_failed",
    "message": "The request body is invalid.",
    "details": [
      {
        "field": "name",
        "issue": "Name is required."
      }
    ],
    "retryable": false
  }
}
```

## Postman Collection

The Postman collection uses these variables:

- `base_url`
- `api_token`
- `project_id`

Import `postman/agent-ready-api-template.postman_collection.json` into Postman and set the variables for your environment.

## CI

The included GitHub Actions workflow runs:

```bash
npm run check
```

The checker validates:

- OpenAPI file exists and includes key readiness sections.
- Postman collection is valid JSON.
- Collection requests include auth, tests, and expected variables.
- Documentation files exist.

## License

MIT
