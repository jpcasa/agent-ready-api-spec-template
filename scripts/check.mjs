import { readFile } from "node:fs/promises";

const requiredFiles = [
  "openapi.yaml",
  "postman/agent-ready-api-template.postman_collection.json",
  "docs/agent-readiness-checklist.md",
  "docs/side-effects-and-safety.md",
  "README.md"
];

for (const file of requiredFiles) {
  await readFile(file, "utf8");
}

const openapi = await readFile("openapi.yaml", "utf8");
const collection = JSON.parse(await readFile("postman/agent-ready-api-template.postman_collection.json", "utf8"));

const checks = [
  ["OpenAPI 3.1", /openapi:\s*3\.1\.0/.test(openapi)],
  ["servers defined", /servers:\n\s+- url:/.test(openapi)],
  ["bearer auth defined", /bearerAuth:\n\s+type:\s+http/.test(openapi)],
  ["operation IDs present", (openapi.match(/operationId:/g) || []).length >= 5],
  ["structured errors present", /ErrorResponse:/.test(openapi) && /retryable:/.test(openapi)],
  ["rate limits present", /X-RateLimit-Limit/.test(openapi) && /Retry-After/.test(openapi)],
  ["pagination present", /Pagination:/.test(openapi) && /next_cursor/.test(openapi)],
  ["side-effect warning present", /persistent side effect/i.test(openapi)],
  ["Postman collection schema", collection.info?.schema === "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"],
  ["Postman variables", Array.isArray(collection.variable) && collection.variable.some((item) => item.key === "base_url") && collection.variable.some((item) => item.key === "api_token")],
  ["Postman auth", collection.auth?.type === "bearer"],
  ["Postman requests", JSON.stringify(collection).includes("Archive project") && JSON.stringify(collection).includes("List projects")],
  ["Postman tests", JSON.stringify(collection).includes("pm.test")]
];

const failed = checks.filter(([, passed]) => !passed);

if (failed.length) {
  for (const [name] of failed) console.error(`Failed: ${name}`);
  process.exit(1);
}

console.log(`Passed ${checks.length} template checks.`);
