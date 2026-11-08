# Relay website

Source for the deployed Relay marketing website, separate from the Next.js application at the repository root.

Live site: https://relay-ai-business-studio.candidcanopy2.chatgpt.site

The website focuses on AI inbound receptionists, with supporting website, CRM, and automation services. It includes an illustrative dashboard, solution planner, contact information, and a lead form.

## Build

From this directory, run `node build.mjs`. No package installation is required. The build embeds the HTML, CSS, and browser JavaScript into `dist/server/index.js`, a Cloudflare Worker module.

- `dist/index.html`, `dist/style.css`, `dist/app.js`: editable frontend source.
- `worker.js`: static asset serving and the `/api/leads` submission handler.
- `.openai/hosting.json`: Sites identity and the R2 `BUCKET` binding.

Lead submissions require the deployed R2 binding and are saved as JSON objects under `leads/`. This implementation does not send notification emails or sync a CRM. Dashboard metrics and call conversations are illustrative; live telephony integrations are not connected.

Opening the HTML directly does not provide the submission endpoint. Deploy the Worker with its storage binding for working lead collection.
