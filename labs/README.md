# Enterprise Operations Lab

Seven interactive portfolio demonstrations for IT infrastructure and operations.

**[Open the interactive lab](https://omkard1.github.io/labs/)** · [Executive portfolio](https://omkard1.github.io/)

All datasets, budgets, business names and scenarios are synthetic. This is an illustrative learning portfolio, not evidence that the lab was deployed to an employer or customer. The browser does not connect to any enterprise system.

| Demonstration | What to explore | Source documentation |
|---|---|---|
| Network architecture | Inter-VLAN traffic and WAN failover | [Network](network/README.md) |
| Endpoint compliance | Device security baseline and access decision | [Intune](intune/README.md) |
| Asset management | Inventory filters, status and CSV exports | [Assets](assets/README.md) |
| Automation | Read-only PowerShell inventory reporting | [Script](automation/README.md) |
| Infrastructure procurement | Vendor scores and budget checks | [Project delivery](procurement/README.md) |
| Disaster recovery | RPO, RTO and restore validation | [Recovery](recovery/README.md) |
| IT operations | Incident priority and handover | [SOP](sop/README.md) |

## Run locally

From this directory, run `python -m http.server 8080` and open `http://localhost:8080`. The standalone HTML, CSS and JavaScript have no third-party dependencies, external data processing or credentials. To try a specific lab, append its ID to the URL (for example, `#network`).

The PowerShell script is a separate executable sample; the browser panel previews its results rather than executing PowerShell.

## Check the simulation

Run `node test-lab.cjs` to verify core calculations, CSV data parity and smoke-test all seven panels. This does not replace visual browser testing.
