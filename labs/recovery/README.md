# Backup and disaster recovery

[Launch recovery testing](https://omkard1.github.io/labs/#recovery)

## Design approach

Choose recovery point objective (RPO) and recovery time objective (RTO) with business owners. Maintain separate protected backup copies, including an offsite/offline or appropriately immutable copy where feasible. Monitor backup job health and verify restorability in an isolated environment.

## Simulation

- RPO: backup age at the incident must not exceed the target.
- RTO: elapsed restore time must not exceed the target.
- Integrity: recovered data and service must be validated.
- Overall pass: all three conditions hold.

Example: target RPO 4 hours and RTO 8 hours, backup age 3 hours, restore time 6 hours, integrity verified = PASS. Raise backup age to 5 hours = FAIL. Set integrity to No = FAIL even if timing goals are met.

## Recovery checklist

Declare incident and identify stakeholders; isolate the issue safely; identify approved recovery point; restore in an isolated target; verify data and application functionality; obtain owner approval; return to service under change control; document actual timings, lessons and corrective actions.

The scenarios are simulated, not backup product test results or guaranteed production SLAs.
