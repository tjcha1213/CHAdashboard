# CHA Application Dashboard MVP

Two connected views in the original blue-and-white dashboard layout:

- **Applicant portal:** application details, status timeline, assigned staff, document upload and preview, correction instructions, and messages.
- **CHA staff & officers:** searchable application directory with status and team filters. Open each application to see household and program details, assigned officer, document files, third parties, internal notes, activity and applicant messages.

## Sample applicants and historical files

The deterministic fictional dataset contains **120 unique applicants and 240 applications**: 120 files from 2026, plus 30 completed files for each year from 2022 through 2025. Every applicant has a current-year file and a separate earlier file with its own documents, partner records, messages and dated activity log.

Staff can combine application year, status, assigned team and text filters. Results are paginated at 20 files per page. Open **Application history** inside an individual file to navigate that applicant's records across years; open **Notes & activity** to read the selected file's log. Historical files remain read-only. Applicants can select a prior application through their own **Application history** selector and read its completion log.

## Applicant search and property map

The applicant preview includes a search field for names, current application IDs and property names. Searching narrows the dropdown without silently switching the currently viewed applicant.

Ten real CHA directory locations appear on an interactive Leaflet/OpenStreetMap map. Click a marker, property-list entry or property dropdown to filter the staff directory. Counts reflect year, status, assigned-team and text filters. Each application's overview and applicant portal include its linked property's address, map and official CHA details link. Historical files retain the same illustrative property association.

Property names, addresses and coordinates were retrieved on December 9, 2026 from [CHA's official housing directory](https://cambridge-housing.org/applicants/housing-directory/) and its public store-search endpoint. Selected sites: Jackson Gardens, Putnam Gardens, Lincoln Way, Woodrow Wilson Court, Roosevelt Towers Low Rise, Newtowne Court, Millers River Apartments, Frank J. Manning Apartments, Daniel F. Burns Apartments and Jefferson Park State. Per-property source URLs are in `src/properties.ts`. Map points come from the directory and do not identify units or establish historical ownership.

**All applicant-to-property associations remain fictional**, including voucher and historical records. They do not represent actual residents, placements, eligibility or CHA's complete portfolio. Street tiles load from OpenStreetMap and require internet access; the property list and filters remain usable when tiles fail. Applicant names and files are not sent to the map provider.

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
