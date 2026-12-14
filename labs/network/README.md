# Campus network architecture lab

[Launch network simulation](https://omkard1.github.io/labs/#network)

## Design concept

```
 ISP A (primary) ──┐
                   ├─ Firewall ─ Core managed switch ─ Access switches / APs
 ISP B (backup) ───┘                   │
                   VLAN 10 Staff ─────┤
                   VLAN 20 Students ──┤
                   VLAN 50 Security ──┤
                   VLAN 60 Management ┘
```

Illustrative topology using a firewall and managed switches, with 802.1Q trunks and logically separate access networks. Use distinct non-overlapping subnets and restrict administrative access. This is not an employer's real configuration.

| Source | Destination | Service | Lab decision |
|---|---|---|---|
| Staff | Internet | HTTPS | Allow |
| Staff | Security | HTTPS | Allow (viewing example) |
| Students | Security | Any | Deny |
| Security | Internet | Any | Deny |
| Management | Any | Any | Allow (simplified model only) |
| Other routed flows | Any | Any | Deny by default |

Same-VLAN traffic is modeled as local switching; production host isolation and endpoint firewalls can impose additional constraints. In production, limit management to specific authorized source hosts, services and destinations. Validate routing, DHCP scopes, access/trunk mapping, logging, and approvals before implementing.

## Demonstrate

1. Staff → Internet, HTTPS: allowed when WAN is available.
2. Change primary WAN to offline: backup carries permitted internet flows in the simulation.
3. Change both WAN links to offline: internet traffic cannot be delivered.
4. Student → Security: denied.
5. Verify access to required systems and review logs on an isolated lab firewall before any real change.

The 70/30 healthy WAN distribution is an illustrative policy, not measured throughput or a real Sophos configuration export.
