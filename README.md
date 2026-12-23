# Legacy Health Scanner demo

A click-through demo of the Legacy Health Scanner by Sphere: one health score, and a ranked list of
what to fix first, for older business systems.

> **This is a demo with sample data. The scanner is not in this repository.**
> Every company, system and finding shown here is fictional. The scanner itself is available on request.

![The health score screen of the demo, showing a score of 34 out of 100 for a fictional company](docs/screenshot.png)

## What the tool answers

"How outdated is our system, and what should we worry about first?"

The scanner reads two files that most teams can export in minutes: a system inventory and a .NET
configuration file. It then gives one score that a manager can read, with findings an engineer can check.
It combines four things in one ranked list:

- **Support dates** for runtimes, operating systems, databases, libraries and application servers.
- **Risky settings**, such as passwords in clear text or detailed error pages shown to visitors.
- **Modernization blockers**: technology with no direct upgrade path.
- **Delivery risk**: systems with no owner, no automated tests or no recent release.

It needs no source code, no cloud account and no connection to your systems.

## Run the demo

You need Node.js 24 or later and Git.

```
git clone <this repository> && cd legacy-health-scanner-demo
corepack enable
pnpm install
pnpm dev
```

Then open the address it prints, usually http://localhost:5173.
If your Node.js version does not include Corepack (Node.js 25 and later), run `npm install -g pnpm` instead of `corepack enable`.

With Docker instead: `docker compose up`, then open http://localhost:8080 (set `DEMO_PORT` to use another port).

Other commands: `pnpm test` (unit tests), `pnpm e2e` (browser tests), `pnpm build` (static site in `apps/demo/dist`).

## Request access

The preview runs the real scanner on your own files, on your own computer.
[Request access on the Sphere website](https://www.sphereinc.com/services/platform-reboot?utm_source=github&utm_medium=demo&utm_campaign=legacy-health-scanner#contact-form).
After the preview, you can ask for the full report: every finding, with effort estimates and an order of fixes.

## What the preview checks

| Area | Checks |
|---|---|
| Platform | Runtime, operating system and database out of support; support ending within 12 months |
| Dependencies | Library, framework or application server out of support |
| Security | Secrets in clear text; unsafe production settings; weak cryptography or cookie protection |
| Architecture | Technology with no direct upgrade path |
| Delivery | Systems with no owner, no automated tests or no release in two years |

Products are matched by exact name. Anything the scanner does not recognize is shown as
"Not recognized, not scored", never guessed. The score always shows how many of the ten checks ran.

## Privacy

- This demo makes no network requests after it loads: no analytics, no remote fonts, no tracking.
- The preview runs on your own computer. Your files are read in memory and never leave it.
- Passwords and keys are recorded as present. Their values are never kept or shown.

The full privacy notice is the demo's Privacy page (`/privacy`).

## Limits

The result is an automated first look based on the files provided. It is not a security audit.
It does not read source code or connect to your systems. The check weights are Sphere's own
judgment, not an industry standard; the demo's "How it works" page shows the method.

## What is in this repository

- `apps/demo`: the demo app (React, Vite, Tailwind CSS).
- `packages/ui`: the screens shared with the preview.
- `packages/contracts`: the data formats for scan results.
- `apps/demo/src/data/demo-data.json`: precomputed sample results for the fictional company.

Fixes to the demo are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). The license does not cover the
Sphere name or logo. Product names belong to their owners, and no endorsement is implied.
