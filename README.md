# CHA Application Dashboard MVP

Two connected views in the original blue-and-white dashboard layout:

- **Applicant portal:** application details, status timeline, assigned staff, document upload and preview, correction instructions, and messages.
- **CHA staff & officers:** searchable application directory with status and team filters. Open each application to see household and program details, assigned officer, document files, third parties, internal notes, activity and applicant messages.

## Sample applicants and historical files

The deterministic fictional dataset contains **120 unique applicants and 240 applications**: 120 files from 2026, plus 30 completed files for each year from 2022 through 2025. Every applicant has a current-year file and a separate earlier file with its own documents, partner records, messages and dated activity log.

Staff can combine application year, status, assigned team and text filters. Results are paginated at 20 files per page. Open **Application history** inside an individual file to navigate that applicant's records across years; open **Notes & activity** to read the selected file's log. Historical files remain read-only. Applicants can select a prior application through their own **Application history** selector and read its completion log.

## Try the workflow

1. Select Maria Santos in the applicant preview and upload a test PDF, JPG or PNG (up to 10 MB) for proof of income.
2. Switch to CHA staff & officers and open Maria's application file. Under Documents, preview the actual uploaded file, update its review status and add correction instructions. Instructions save when the field loses focus.
3. Under Third parties, inspect the employer, school and bank requests, household members, contacts, deadlines and attempt history. Log a contact attempt or record a response status.
4. Update the application stage or assigned officer. Add an internal note or send an applicant message.
5. Return to the applicant portal to see shared document statuses, instructions, application stage and messages. Internal notes and partner contact details remain in the staff view.

## Prototype scope

All seeded records and contacts are fictional. The view switch and applicant selector are demonstration controls, not authentication or authorization. State lives in browser memory and resets on refresh. Uploaded files use local browser object URLs and are not transmitted to CHA or a server. Seeded document records show their metadata; they do not pretend to contain real personal files. Upload a test document to demonstrate actual preview and download.

This MVP is not a production tenant system. Production use needs authenticated applicant/staff roles, server-enforced permissions, secure document storage, persistent records and audit history, and integration with CHA's systems. No real emails or verification requests are sent by this prototype.

## Development

Use Node 24. Run `npm ci`, then `npm run dev`. `npm run build` runs TypeScript validation and creates `dist/`. GitHub Actions deploys pushes to `main` to GitHub Pages at `/CHAdashboard/`.
