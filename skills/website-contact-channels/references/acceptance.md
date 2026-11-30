# Acceptance checklist (copy into project)
Statuses: PASS / FAIL / BLOCKED / NOT_APPLICABLE. Initially all pending (record BLOCKED or not run with reason). Every enabled channel must pass relevant live checks before release. A removed optional channel may be N/A only with owner approval. No real credentials, phone OTP, private conversation content in evidence.

| ID | Check | Pass criterion | Evidence / owner |
|---|---|---|---|
| A01 | Ownership | Customer approves public values; account access/recovery/MFA and backup operator verified | Signed intake; owner |
| A02 | Syntax | Correct mailto/tel, official HTTPS destinations, encoded message; no placeholder, stale link, unsafe scheme or secret | Config and build validation; developer |
| A03 | Design and placement | Follows the direction agreed with the owner (or records why existing styling was retained); no bundled example is a visual baseline. Footer all enabled; sidebar priority direct channels only; existing site intact; every agreed page/locale | Choice/preview reference and implemented page screenshots/HTML; owner + developer |
| A04 | Responsive | 320/390/768/1440 widths, desktop+mobile, 200% zoom: no clipping or overflow. Scroll with existing menus, consent UI and widgets open where applicable; contact UI neither hides content nor blocks page controls. Mobile in-flow or approved equivalent | Screenshot/device matrix; developer |
| A05 | Accessibility | Use keyboard and touch to reach and activate each link; visible focus, meaningful names, usable targets. If shortcuts expand, open and close them without hover or a focus trap. Basic contacts remain reachable without JS | Keyboard/touch results, browser/a11y report; developer |
| A06 | Email | Click opens correctly configured compose recipient where handler exists, copy visible address works without handler; external Gmail/Outlook inbound and reply with benign test attachment | Redacted received/reply timestamps; sales |
| A07 | Phone | Correct international number; handset dialer resolves; real target-market call reaches staffed line or approved voicemail and callback | Redacted call log; sales/tester |
| A08 | WhatsApp | Correct business identity, message sent manually by independent account, received and replied; mobile + desktop/web path checked; fallback if app absent | Redacted round-trip; sales/tester |
| A09 | Social profiles | Each profile opens expected organization as independent user; label does not imply unavailable messaging | URL and screenshot per profile; owner |
| A10 | Messaging | Each enabled Messenger/LINE/Telegram/Signal/etc direct channel receives and replies from external account; login/add-friend requirement explained | Round-trip per channel; owner |
| A11 | Degradation | No handler, app not installed, sign-in required, blocked provider: visible email/existing contact form remain reachable. No dead empty buttons | Scenario results; tester |
| A12 | Tracking | If in scope: consent respected, one event per click, no personal data or full link, no click counted as confirmed inquiry | Debug evidence; developer |
| A13 | Release | Build/lint as applicable passes; production cache purge and smoke test; rollback snapshot/diff documented | Commands/output/production URL; developer |
| A14 | Handoff | Owner independently logs in, receives and replies, understands where to edit contacts, hours and backup; maintenance cadence agreed | Owner signoff; owner |

Record: `date | ID | channel | page/placement | device/browser | status | evidence | owner | next action`.
Use unique benign test text `CONTACT-QA-YYYYMMDD-01`. Never send to unsuspecting third parties or automate messages to live users. Target-market tester must consent; disclose untested region/device. Check monthly (recommended, agree SLA) and after domain/number/profile/theme changes. If endpoint fails, remove or downgrade only with owner approval, keep fallback; restore using previous config/version. Do not equate a click with a lead or make a deliverability guarantee.
