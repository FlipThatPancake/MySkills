---
name: security-audit
description: "Use when asked to audit an app for security before launch, check a vibe-coded app for vulnerabilities, or review its security risks."
---

# Launch security audit

Trace each applicable risk from entry point to server-side enforcement; a hidden UI or client-side check does not enforce a boundary.

Check admin access and role escalation; object-level authorization (IDOR); exposed secrets; server-side prices, quantities and coupon limits; payment webhook verification; login and OTP rate limits; prompt injection; XSS; file uploads; exposed .env and .git files; and SQL injection.

For each finding, give the affected location, attack path, impact, and a concrete fix, ordered by severity.
Report checks that were not applicable or could not be verified, including controls outside the repository, so absence of evidence is not reported as safety.
Do not expose secret values in the report; identify their location and recommend rotation when exposed.
