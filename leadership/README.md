# IT Leadership Experience

[Open the portal](https://omkard1.github.io/leadership/) · [Original technical labs](https://omkard1.github.io/labs/)

This is a dependency-free browser portfolio showcasing IT leadership competencies. All virtual devices, telemetry, alerts, inventory and budget figures are synthetic; the separate case studies reflect résumé-reported professional experience.

## Features

- Command centre: 16 synthetic devices across three sites, optional timer, failure injection, incident acknowledgements, SLA targets, filters and CSV exports.
- 3D infrastructure twin: WebGL model, rotation/zoom, shared simulated rack states and shader-based fault highlights; static fallback.
- IT manager dashboard: adjustable CAPEX/OPEX/contingency, utilization, vendor compliance, renewal filter and downloadable management report.
- Defensive security centre: a fictional alert queue and staged response workflow. It does not scan or change real systems.
- Recruiter assistant: local keyword-matched curated FAQ, not a generative AI service.
- Career experience: four résumé-based case studies and five timeline engagements.
- Resources: public redacted ATS PDF, document-checked certificate details and issuer links, eight practice questions, six downloadable templates/guide files.

Data remains within the browser session. Refresh resets the simulations. No network credentials or API keys are required.

## Run and test
Serve the site root over HTTP (for example, `python -m http.server 8080`), then open `/leadership/`. Test the model and event workflows using `node leadership/test-experience.cjs`. WebGL availability depends on browser/hardware. The static fallback will display otherwise.

## SEO
The site's public sitemap and robots.txt help search engines discover the portfolio; indexing/ranking are not guaranteed. Add a URL-prefix property for https://omkard1.github.io/ in Google Search Console, verify site ownership using its provided verification method, then submit sitemap.xml and request indexing of the home and leadership URLs. Never publish unrequested credentials or secrets.
