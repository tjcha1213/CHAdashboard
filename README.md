# CHA Application Dashboard MVP

Two connected views in the original blue-and-white dashboard layout:

- **Applicant portal:** application details, status timeline, assigned staff, document upload and preview, correction instructions, and messages.
- **CHA staff & officers:** searchable application directory with status and team filters. Open each application to see household and program details, assigned officer, document files, third parties, internal notes, activity and applicant messages.

## Sample applicants and historical files

The deterministic fictional dataset contains **120 unique applicants and 240 applications**: 120 files from 2026, plus 30 completed files for each year from 2022 through 2025. Every applicant has a current-year file and a separate earlier file with its own documents, partner records, messages and dated activity log.

Staff can combine application year, status, assigned team and text filters. Results are paginated at 20 files per page. Open **Application history** inside an individual file to navigate that applicant's records across years; open **Notes & activity** to read the selected file's log. Historical files remain read-only. Applicants can select a prior application through their own **Application history** selector and read its completion log.

## Applicant selector and property map

The applicant preview uses the original dropdown of 120 hypothetical applicants, without a search bar.

Ten real CHA properties appear on an interactive Leaflet/OpenStreetMap map. Nearby properties cluster at wider zoom levels; click a group or zoom in to reveal individual pins. At zoom 17 and above, every property has its own pin anchored at the saved address coordinates, without artificial offsets. Group numbers count properties. Hover over an individual pin to see its name, mapped address, matching hypothetical application count and location notes. Click a pin, property-list entry or property dropdown to filter the staff directory. Application counts reflect year, status, assigned-team and text filters. Each application's overview and applicant portal include its linked property's address, map and official CHA details link. Historical files retain the same illustrative property association.

Property names and directory addresses were retrieved on December 9, 2026 from [CHA's official housing directory](https://cambridge-housing.org/applicants/housing-directory/) and its public store-search endpoint. Selected sites: Jackson Gardens, Putnam Gardens, Lincoln Way, Woodrow Wilson Court, Roosevelt Towers Low Rise, Newtowne Court, Millers River Apartments, Frank J. Manning Apartments, Daniel F. Burns Apartments and Jefferson Park State. Per-property source URLs are in `src/properties.ts`. Pin coordinates now come from the [City of Cambridge GIS address-point layer](https://gis.cambridgema.gov/arcgis/rest/services/AddressDashboard/MapServer/0), matched by building address. City address IDs are retained in `src/properties.ts` for verification. The city maps doorway locations where possible; these are not survey-grade or apartment-level coordinates. CHA lists 44A Lincoln Way and 266 B Rindge Avenue, while city records resolve only 44 Lincoln Way and 266 Rindge Avenue. Both forms and the limitation appear in hover details. No unit-level precision or historical ownership is implied.

**All applicant-to-property associations remain fictional**, including voucher and historical records. They do not represent actual residents, placements, eligibility or CHA's complete portfolio. Street tiles load from OpenStreetMap and require internet access; the property list and filters remain usable when tiles fail. Applicant names and files are not sent to the map provider.

## Property photographs

Actual property photographs appear in the linked-property card, map property list and individual pin hover details. All ten images are sourced from CHA and served locally as optimized JPEGs. Original URLs and credits are retained in `public/properties/sources.json` and `src/properties.ts`; full-size detail cards link to the source.

Roosevelt Towers Low Rise uses the exterior photograph extracted from page 15 of CHA's April 2024 Family Housing Program brochure. The directory thumbnail reused a Putnam Gardens image, so that mismatched thumbnail was not used. These are published property photos and are not represented as current site-condition inspections.

## Quick reminders

Both applicant and staff application views include **Send reminder**. Applicants choose their property team or assigned officer and can request a status update, document review or appointment follow-up. Staff can send document, deadline or signature reminders. Suggested messages are editable before sending.

Incoming reminders appear prominently with an **Acknowledge** action. The sender sees the acknowledgement and timestamp in reminder history; each send and acknowledgement also enters the application's activity log. The staff directory flags applications with pending applicant reminders. Identical outstanding reminders to the same recipient are blocked, and historical files remain read-only.

## Demo intake

The staff application directory includes **Add person**, a lightweight intake form for creating up to ten additional applicant or current-resident profiles. Each new profile receives a unique demo file ID, contact and household details, property/program assignment, a clean document checklist, and its own staff and applicant portal views. New profiles remain searchable in the directory and participate in the existing filters and metrics.

Added demo profiles and their subsequent portal changes are stored locally in the browser and survive refreshes on the same device. They are not shared with other browsers or users, and uploaded file contents are not retained after a refresh. Production storage still requires authenticated server-side records and secure document storage.

Reminders use the same in-memory application state as the rest of this MVP. They are visible across the two views in this browser session, not across independently logged-in devices. No email, SMS, push notification or background delivery is implemented; production delivery requires persistent records, authenticated routing and a notification service.

## Try the workflow

1. Select Maria Santos in the applicant preview and upload a test PDF, JPG or PNG (up to 10 MB) for proof of income.
2. Switch to CHA staff & officers and open Maria's application file. Under Documents, preview the actual uploaded file, update its review status and add correction instructions. Instructions save when the field loses focus.
3. Under Third parties, inspect the employer, school and bank requests, household members, contacts, deadlines and attempt history. Log a contact attempt or record a response status.
4. Update the application stage or assigned officer. Add an internal note or send an applicant message.
5. Return to the applicant portal to see shared document statuses, instructions, application stage and messages. Internal notes and partner contact details remain in the staff view.

## Prototype scope

All seeded records and contacts are fictional. The view switch and applicant selector are demonstration controls, not authentication or authorization. State lives in browser memory and resets on refresh. Uploaded files use local browser object URLs and are not transmitted to CHA or a server. Seeded document records show their metadata; they do not pretend to contain real personal files. Upload a test document to demonstrate actual preview and download.

This MVP is not a production tenant system. Production use needs authenticated applicant/staff roles, server-enforced permissions, secure document storage, persistent records and audit history, and integration with CHA's systems. No real emails or verification requests are sent by this prototype.

## Mobile layout

The same site automatically adapts to phone widths of 760px or less. The staff directory becomes labeled application cards with eight files per page, while desktop retains its table and twenty-file pagination. Both views use the same records, filters, file actions and reminder state. Resizing resets pagination to page one and retains the selected filters.

Phone layouts use full-width form controls, 44px touch targets, a compact vertical application timeline, wrapping file navigation, and a full-screen document viewer. The staff property map starts collapsed to keep the directory easy to reach. Expand it and tap a pin or property card to filter applications and reveal the selected property's photo, address and details. Property cards can be swiped horizontally. Desktop map hover details remain available. Arabic layout and all portal languages carry into the mobile view.

## Portal languages

A language selector in the shared header is available throughout both applicant and staff portals: English, Spanish, Portuguese, Haitian Creole, Simplified Chinese, Arabic and Amharic. The choice is saved locally on the device and carries between portals without resetting the open file, filters, or in-memory application changes. Arabic sets right-to-left page direction. Accessible labels, document metadata, dates, map controls/tooltips, seeded messages and historical logs, and reminder templates are localized.

Translations are bundled locally in `src/locales/catalog.json`; switching languages makes no translation-service requests and sends no applicant information outside the dashboard. The CHA header, proper names, official addresses, IDs and filenames remain unchanged. User-written messages, edited reminders, staff notes/instructions and uploaded document contents remain in their original language; automatic translation of private correspondence or file contents is not implemented. Map street labels are part of the external map imagery.

`src/i18n.tsx` localizes React elements before rendering, with stable original values for select options and application status logic. It does not mutate React-owned DOM. Separate map/photo components use the language context. New visible copy needs entries in all six translated columns, in the order Spanish, Portuguese, Haitian Creole, Chinese, Arabic and Amharic. Placeholder numbers must be preserved. Mark user-authored content with `translate="no"`. These are prototype translations, not CHA-approved language materials; qualified language reviewers should review them before production use.

Run `npm run test:i18n` for catalog completeness, placeholder, source-copy coverage, date, identity-preservation and dropdown-value checks.

## Development

Use Node 24. Run `npm ci`, then `npm run dev`. `npm run build` runs TypeScript validation and creates `dist/`. GitHub Actions deploys pushes to `main` to GitHub Pages at `/CHAdashboard/`.
