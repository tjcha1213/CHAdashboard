# CHA Recertification Workspace

A staff walkthrough prototype based on the **Cambridge Housing Authority Recertification Redesign Final Report** by Toby Arment, TJ Cha, Lauren Mitchell and Emma Voligny (pp. 1–3).

## Three-minute walkthrough

Use **Start 3-minute walkthrough** for the four-step presentation guide.

1. **Staff workspace (45 seconds):** Introduce the report findings, then the sample queue. Filter by verification or search by resident, case ID, property or owner. Select another case to show the handoffs and express-lane eligibility caveat.
2. **Verification (60 seconds):** Open Maria Santos. Log the third follow-up to reveal the Unable to Obtain pathway. Record a sample response to move the case to staff review. Receipt does not approve verification or complete recertification.
3. **Resident experience (45 seconds):** Add a sample income document. Show the distinction between receipt and review, the per-member checklist and the demo message composer. Discuss paper, language assistance and required wet signatures.
4. **Evidence & rollout (30 seconds):** Close with the four workstreams and phased pilot. Explain that baselines come before targets, policy changes require compliance review, and Yardi integration should prevent duplicate entry.

Use **Reset demo** before presenting. Refreshing also resets the demo.

## Data and scope

- All named households, case records, properties, deadlines and activity are fictional demonstration data.
- The 70% on-time, 25% unsuccessful verification and 50% top-bottleneck figures are report findings, not measurements from the demo cases. The report combines interviews with a staff survey (N=17).
- The two-attempt rule, express lane and rollout are proposals, not adopted CHA policies. The demonstration tracker retains the three-attempt process described in the report.
- No Yardi connection, authentication, role-based access, document storage, real message delivery or e-signature is implemented. Sample actions change in-memory state only; no personal documents are requested.
- This is a discussion prototype, not a tenant service or a system for eligibility decisions.

## Development

Use Node 24, matching CI. Run `npm ci`, then `npm run dev`. Run `npm run build` for TypeScript validation and a production build in `dist/`.

GitHub Actions deploys pushes to `main` to GitHub Pages at `/CHAdashboard/`.
