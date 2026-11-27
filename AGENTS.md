# AGENTS.md

Repository-wide guidance for agents maintaining this project. For implementing contact channels in another website, use the skill rather than copying these repository rules.

- Read README.md, skills/website-contact-channels/SKILL.md and relevant references before editing. Inspect the current branch and diff; preserve unrelated changes.
- Keep this a lightweight, reusable skill and reference implementation: Astro first, WordPress second, native HTML fallback. Native links are the default; add no SDK, API or dependency without a justified requirement.
- Keep one public configuration source, examples disabled, profile links distinct from direct messaging, and mobile content unobstructed. Preserve existing inquiry routes and copyable contact details.
- For provider behavior, verify current official documentation; preserve original links, Chinese explanations and uncertainty. Keep Markdown, HTML, skill references and A01–A14 acceptance criteria consistent.
- Use synthetic fixtures. Never commit credentials, OTPs, private customer data or message evidence. Do not perform real account changes, communications, purchases or deployment without authorization.
- For URL or configuration changes, add regression cases. Run `npm test` and `npm run check:example` from the root (Node.js 20+, no install required). Update documented counts only from actual output.
- For Astro/layout changes, follow docs/LOCAL_TESTING.md and run relevant build, mobile and accessibility checks in a real target project if available. Distinguish repository checks from A01–A14 live acceptance; report unrun or blocked checks.
- Keep changes bounded; report files changed, actual tests, results, limitations and rollback. Commit or push only when authorized; never force-push.

For end users and terminal invocation examples, see [docs/AGENT_USAGE.md](docs/AGENT_USAGE.md).
