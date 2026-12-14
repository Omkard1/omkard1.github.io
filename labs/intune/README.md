# Endpoint compliance and access lab

[Launch the endpoint simulator](https://omkard1.github.io/labs/#intune)

## Illustrative baseline

- Supported OS; enrollment and device ownership validated.
- Encryption enabled; supported security updates current.
- Multifactor authentication and enrollment verified.
- Device access is granted only if all five modeled controls pass.

The demo assumes these simplified checks for a fictional tenant. Real Microsoft Intune and Entra Conditional Access requirements depend on licensing, OS, management mode, configuration and policy scope. MFA is an identity access control, not itself an Intune device compliance setting.

## Implementation approach

1. Define platform-specific baseline and compliance criteria.
2. Pilot enrollment and configuration profiles with a dedicated test group.
3. Evaluate compliance and identity access policies in a safe report-only/test process where available.
4. Validate exceptions, helpdesk remediation, emergency access and rollback with stakeholders.
5. Review compliance and access logs, document approval, and stage rollout.

## Demonstrate

Select Windows with every control present: access granted. Switch encryption or MFA to No: access denied with a failed-control explanation. Restore the control and reevaluate. Nothing is enrolled, wiped or changed in a real tenant.
