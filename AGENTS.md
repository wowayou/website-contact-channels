# AGENTS.md

Repository-maintenance rules only. Do not copy this file into a customer project as the skill's execution instructions.

- Inspect the current branch, diff and repository instructions before editing; preserve unrelated work.
- Single-source policy: README.md owns installation, invocation and updates; skills/website-contact-channels/SKILL.md is the sole execution entrypoint. Its references and assets own detailed rules and acceptance criteria. Do not duplicate them in AGENTS.md, README examples, or separate agent guides. Chinese human-facing manuals explain the workflow, not a competing agent standard. Update affected representations when their source changes.
- Follow the [Agent Skills specification](https://agentskills.io/specification): one matching skill directory and SKILL.md, concise instructions, directly linked on-demand resources. Keep client-specific setup outside the skill. Do not introduce a second skill manifest or independent local copies of the workflow.
- Verify mutable provider facts against official sources. Preserve original links, research dates and uncertainties; avoid unrelated rewrites.
- Use synthetic fixtures. Do not commit credentials, OTPs, customer data or private message evidence.
- For logic/config changes, add regression tests and follow docs/LOCAL_TESTING.md. For docs-only changes, check links, commands and source boundaries. Report actual results and unperformed live tests; never reuse historical passes as current verification.
- Keep changes bounded. Report changed files, limitations and rollback. Commit or push only when authorized; never force-push.
