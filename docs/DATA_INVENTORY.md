# Data and external-service inventory

Record external services, scripts and SDKs here. Update the inventory when a service is added or its data use changes.

| Data or service | Why it is needed | Where it is stored | Who can read it | Third party? | Added in (CR) |
|---|---|---|---|---|---|
| Supabase (database and authentication) | Store listing and plot data and authenticate staff | Supabase project (EU region) | Public visitors can read published listings; staff access is controlled by database policies | Yes | CR-09, CR-10 |
| Google Fonts (Inter, build-time download) | Provide the site's font | Font files are included in the site build and served by the site | Site visitors | Yes; font fetched at build time | CR-05 |
| GitHub Actions | Run repository CI checks | Workflow logs and results are hosted by GitHub | Public repository users can view published workflow runs | Yes | CR-07 |
| VS Code Dev Tunnels (optional local development) | Forward the local development server for remote browser testing | Request traffic is relayed through Microsoft Dev Tunnels; application state remains in the configured local or Supabase data stores | Microsoft Dev Tunnels handles forwarded traffic; use only non-sensitive test data | Yes | Forwarded admin login fix |
