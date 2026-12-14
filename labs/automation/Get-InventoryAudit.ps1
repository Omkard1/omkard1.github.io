<# Demonstration only: read-only inventory audit. No network access or endpoint changes. #>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$InputPath,
    [ValidateSet('All sites','Campus A','Campus B','HQ')][string]$Site = 'All sites',
    [switch]$ExceptionsOnly,
    [Parameter(Mandatory = $true)][string]$OutputPath
)
$ErrorActionPreference = 'Stop'
$inputFile = Get-Item -LiteralPath $InputPath
if ($inputFile.PSIsContainer) { throw 'Input must be a CSV file.' }
$outputFile = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($OutputPath)
if ([string]::Equals($inputFile.FullName, $outputFile, [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Input and output must be different.' }
if (Test-Path -LiteralPath $outputFile) { throw 'Output already exists. Choose a new output path.' }
$required = @('Asset ID','Site','Type','Owner','Status','Compliant','Age (years)')
$inventory = @(Import-Csv -LiteralPath $inputFile.FullName)
if ($inventory.Count -eq 0) { throw 'No inventory records found.' }
$headers = @($inventory[0].PSObject.Properties.Name)
foreach ($column in $required) {
    if ($column -notin $headers) { throw "Missing column: $column" }
}
$seen = @{}
foreach ($record in $inventory) {
    $id = $record.'Asset ID'
    if ([string]::IsNullOrWhiteSpace($id) -or $seen.ContainsKey($id)) { throw "Missing or duplicate asset ID: $id" }
    $seen[$id] = $true
    if ($record.Status -notin @('Assigned','In stock','In repair','Retired') -or $record.Compliant -notin @('Yes','No')) { throw "Invalid status or compliance for $id" }
}
$report = @($inventory | Where-Object {
    $_.Status -ne 'Retired' -and
    ($Site -eq 'All sites' -or $_.Site -eq $Site) -and
    (-not $ExceptionsOnly -or $_.Compliant -eq 'No' -or $_.Status -eq 'In repair')
} | Select-Object -Property $required)
if ($report.Count -gt 0) {
    $report | Export-Csv -LiteralPath $outputFile -NoTypeInformation -Encoding UTF8 -NoClobber
} else {
    # Preserve the header for empty results without overwriting an existing file.
    $headerLine = ($required | ForEach-Object { '"' + $_ + '"' }) -join ','
    New-Item -ItemType File -Path $outputFile -Value ($headerLine + [Environment]::NewLine) -ErrorAction Stop | Out-Null
}
[pscustomobject]@{ Rows = $report.Count; Site = $Site; ExceptionsOnly = [bool]$ExceptionsOnly; Output = $outputFile }
