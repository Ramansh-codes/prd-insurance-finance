# PRD Insurance & Finance

## Windows quick start

Install Node.js 24 LTS and double-click Start-Windows.cmd in a fresh checkout. Open the Local URL printed by Next.js and keep that window open. Press Ctrl+C to stop. After dependency changes, run npm.cmd ci before restarting.

This app uses the built-in node:sqlite module. No separate SQLite installation or C++ build tools are required to run the site.

Use Node.js 24 and npm ci, then npm run dev. For production use npm run build and npm start.

## Enquiries

Run a single Next.js Node server with a private persistent volume. Set CONTACT_DATA_DIR to its absolute directory outside the public web root. The default is ./data. The first successful POST creates contacts.sqlite and the contacts table. Ephemeral and read-only serverless filesystems are unsuitable. Restrict filesystem access to the app and authorised operators, encrypt storage and backups, and set a retention policy before launch. Apply request limits at the reverse proxy.

To review enquiries locally with SQLite, run

    sqlite3 -header -column data/contacts.sqlite 'SELECT * FROM contacts ORDER BY id DESC LIMIT 20'

Use the mounted path in production. Existing CSV submissions remain separate. No public read endpoint is exposed.

## Calculator and chat

Replace annualPremium in components/premium.tsx with approved rates. The current demo uses ₹3,000 plus ₹450 per lakh, increased by 3.5% of that subtotal for each year above age 25. Monthly figures are rounded annual amounts divided by twelve. No calculator inputs are stored.

Set NEXT_PUBLIC_CHAT_WEBHOOK before building to enable n8n chat with a public production webhook.
