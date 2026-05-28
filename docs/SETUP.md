# Pipedream Setup

## Publish Private Components

Install and authenticate the Pipedream CLI, then publish an action:

```bash
pd publish components/makepay/actions/create-payment-link/create-payment-link.mjs
```

Deploy a source:

```bash
pd deploy components/makepay/sources/new-payment-links/new-payment-links.mjs
```

## App Auth

When prompted, provide:

- MakePay Key ID
- MakePay Key Secret
- Optional Partner API Base URL

Pipedream stores these in managed auth and injects them through `this.$auth`.

## Registry Submission

Before proposing these for Pipedream's public registry:

- Confirm naming matches the registry conventions.
- Add generated screenshots if requested by Pipedream.
- Add any missing dynamic prop lookups once the public app slug is approved.

