# One-off data fixes

Not migrations. They are not run by the app or CI. Each script is idempotent. A company is never
hard-coded: a script that touches tenant rows takes `-v slug=` and `-v company_id=` from the
operator at onboard time, and aborts if that pair is not one company.

| Script                                   | Writes?                     | Purpose                                                                                    |
| ---------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------ |
| `2026-11-03-session-18h-cap.sql`         | Dry run unless `-v apply=1` | Caps `auth_session.expires_at` at `created_at + 18 h`. Not company-scoped.                 |
| `2026-11-04-meeting-title-normalise.sql` | Dry run unless `-v apply=1` | Rewrites meeting titles that clearly say cycle or review. All companies. Old text is kept. |
