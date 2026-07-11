# Security Policy

## Supported versions

The project is pre-1.0; the latest `main` is the only supported version.

## Reporting a vulnerability

Please **do not open a public issue** for security vulnerabilities.

Instead, report privately via GitHub's
[private vulnerability reporting](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)
(Security → Report a vulnerability) or by emailing the maintainers.

We aim to acknowledge reports within 72 hours and to provide a remediation
timeline after triage.

## Scope

This is a client-side game with no backend and no user accounts (yet). All data
is stored locally in the browser. The most relevant classes of issue are:

- Dependency vulnerabilities (monitored by Dependabot and `npm audit` in CI).
- Cross-site scripting via rendered content (dictionaries are static and typed;
  no user-generated content is rendered as HTML today).

When accounts and a backend are introduced, this policy will expand accordingly.
