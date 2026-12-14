# Read-only inventory reporting in PowerShell

[Open the audit preview](https://omkard1.github.io/labs/#automation) · [Get-InventoryAudit.ps1](Get-InventoryAudit.ps1) · [Sample inventory](../assets/inventory.csv)

## Purpose

Read a CSV, optionally filter by site, exclude retired devices, and optionally include only non-compliant or in-repair active records. Export a CSV report. It does not contact Active Directory, Intune, SCCM, or modify any endpoint.

## Example

From this directory with PowerShell available:

```powershell
./Get-InventoryAudit.ps1 -InputPath ../assets/inventory.csv -ExceptionsOnly -OutputPath ./audit.csv
./Get-InventoryAudit.ps1 -InputPath ../assets/inventory.csv -Site "Campus A" -OutputPath ./campus-a.csv
```

The script validates required fields, permitted status/compliance values and unique nonempty asset IDs. It refuses to overwrite the input or an existing report. Choose a new output filename for repeat runs.

The web lab is a JavaScript preview of this reporting logic; it does not execute the script. Test with the provided synthetic CSV before using other files. PowerShell runtime execution has not been validated in the available development environment.
