# Security review

Changes made:

- Introduced Django with a minimum patched 5.2.20 dependency, environment-based secrets and production security settings.
- Added CSRF-protected contact submissions, bounded field lengths, email validation, ORM storage and authenticated administration.
- Replaced jQuery 3.4.1 with 3.7.1 and Bootstrap 4.4.1 with 4.6.2 for compatibility with the existing markup.
- Removed template purchasing links and PHP manifests from public Django static assets.
- Kept secrets and the development database out of version control.

Verification: all six Django tests pass on Django 5.2.20; all eight pages' referenced local assets resolve; `check --deploy` passes with production settings and a temporary test secret; `collectstatic` succeeds. The temporary check secret is not saved in project settings. No browser-based visual test was performed.

On December 28, 2026, pip-audit reported no known vulnerabilities in the resolved Python runtime requirements or the exact locked runtime versions. Results are in `dependency-audit.json` and `dependency-audit-locked.json`. This result does not cover JavaScript plugins, hosting configuration, or vulnerabilities not yet published.

Limitations:

- This is a focused code review, not a penetration test or a guarantee of no vulnerabilities.
- The template still bundles older frontend plugins (Lightbox, Owl Carousel, Slick, Isotope, WOW and related utilities). Their complete dependency/security review remains outstanding. Bootstrap 4 is a legacy line. Plan a frontend modernization before an Internet-facing production launch.
- Third-party CDN scripts remain a supply-chain dependency. Self-host verified dependencies or add verified integrity hashes and a deployment-specific Content Security Policy.
- Add reverse-proxy rate limiting, operational monitoring, backups and a policy for retaining contact data before launch.
- No mail server or public production deployment is configured.
