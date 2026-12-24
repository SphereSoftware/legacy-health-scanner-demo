# Legacy Health Scanner demo

**[View live demo →](https://spheresoftware.github.io/legacy-health-scanner-demo/)**

> **Demo: sample data.** This is a click-through demo with fictional companies. The scanner is not in
> this repository; it is available on request. The sample exports cover only part of each system, so
> the counts are smaller than a real system would show.

How outdated and over-customized is your CRM or ERP? The Legacy Health Scanner by Sphere reads one
export from **Salesforce, Microsoft Dynamics 365, SAP ECC or Oracle NetSuite** and gives a health score,
four problem areas and the findings to fix first.

![A walkthrough of the demo: the health score of a fictional Salesforce company, the SAP sample, the top findings, one finding with its business effect, and the written sample full report](docs/walkthrough.gif)

## What the tool answers

"Which parts of our system will slow down or block the next upgrade or migration, and what do we fix
first?" Each finding starts with what it costs or risks the business, followed by the evidence an
engineer can check and a next step.

| Area | What it looks for |
|---|---|
| **Custom code** | Code and automation that use retired or deprecated features; several automation tools acting on one record type |
| **Unused fields** | Custom fields, objects, tables and code that nothing uses |
| **Outdated integrations** | Connections on retired or deprecated interfaces; connections without encryption |
| **Security** | Secrets stored in clear text; broad administrator access; integrations that sign in with a password |

The scanner reads configuration only: a Salesforce Metadata API retrieve, a Dynamics 365 solution export,
SAP table extracts, or a NetSuite SDF project. It never reads business records, needs no connection to
your system and sends nothing anywhere. A check that cannot run on an export is shown as not run and is
left out of the score.

## Run the demo locally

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

1. [Request access on the Sphere website](https://www.sphereinc.com/services/platform-reboot?tool=legacy-health-scanner&intent=access&utm_source=github&utm_medium=readme&utm_campaign=legacy-health-scanner#contact-form). It takes about a minute.
2. A Sphere modernization expert replies to set up a short call.
3. You get a download link for the preview, which runs on your own computer on one export and shows your
   score and top five findings.

After the preview you can ask for the full report: every finding, with effort estimates and a
recommended order of fixes, set by a Sphere engineer.

## Privacy

- This demo makes no network requests after it loads: no analytics, no remote fonts, no tracking.
- The preview runs on your own computer. Your export is read in memory and never leaves it.
- Passwords and keys are recorded as present. Their values are never kept or shown.

The full privacy notice is the demo's Privacy page (`/privacy`).

## Limits

The result is an automated first look based on one export. It is not a security audit. The check
weights are Sphere's own judgment, not an industry standard; the demo's "How it works" page shows the
method.

## What is in this repository

- `apps/demo`: the demo app (React, Vite, Tailwind CSS).
- `packages/ui`: the screens shared with the preview.
- `packages/contracts`: the data formats for scan results.
- `apps/demo/src/data/demo-data.json`: precomputed results for four fictional companies, one per platform.

![The home page of the demo, with the health score gauge, the four problem areas and the top three findings](docs/screenshot.png)

Fixes to the demo are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). The license does not cover the
Sphere name or logo. Salesforce, Dynamics 365, SAP and NetSuite are trademarks of their owners, and no
endorsement is implied.
