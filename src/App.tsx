import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Building2,
  RotateCcw,
  Search,
  Clock3,
  Users,
  FileCheck2,
  ArrowUpRight,
} from "lucide-react";

type View = "staff" | "resident" | "roadmap";
type Case = {
  id: string;
  name: string;
  property: string;
  owner: string;
  stage: string;
  due: string;
  action: string;
  priority: string;
  track: string;
};
const cases: Case[] = [
  {
    id: "RC-1842",
    name: "Maria Santos",
    property: "Property A",
    owner: "APM · Team A",
    stage: "Verification",
    due: "Dec 18",
    action: "Follow up with employer",
    priority: "Follow-up due",
    track: "Standard",
  },
  {
    id: "RC-1843",
    name: "James Chen",
    property: "Property B",
    owner: "APM · Team B",
    stage: "Documents",
    due: "Dec 21",
    action: "Request current benefit letter",
    priority: "Resident action",
    track: "Express candidate",
  },
  {
    id: "RC-1844",
    name: "Elena Rivera",
    property: "Property A",
    owner: "Central leasing",
    stage: "Compliance",
    due: "Dec 23",
    action: "Review tax-credit packet",
    priority: "Staff review",
    track: "Standard",
  },
  {
    id: "RC-1845",
    name: "David Brooks",
    property: "Property C",
    owner: "APM · Team C",
    stage: "Signature",
    due: "Dec 28",
    action: "Arrange required wet signature",
    priority: "Appointment",
    track: "Standard",
  },
];
const initialDocs = [
  {
    title: "Current income documents",
    member: "Maria · Adult household member",
    detail:
      "Example request: current pay stubs for the period specified by your APM.",
    status: "Needed",
  },
  {
    title: "Student income information",
    member: "Alex · Adult household member",
    detail:
      "Example request: income information for an adult student living away from home.",
    status: "Received",
  },
  {
    title: "Household information",
    member: "All household members",
    detail: "Review the information on file and tell your APM about changes.",
    status: "Reviewed",
  },
];
const steps = [
  {
    view: "staff" as View,
    title: "See the bottleneck",
    text: "Start with the case queue. One shared view makes the owner, next action and delayed verification visible.",
  },
  {
    view: "staff" as View,
    title: "Act on verification",
    text: "Open Maria’s case, log a follow-up, then record a response. A response moves the case to staff review; it does not complete recertification.",
  },
  {
    view: "resident" as View,
    title: "Make the next step clear",
    text: "Show the household-specific checklist and add a sample document. Receipt and staff review remain separate.",
  },
  {
    view: "roadmap" as View,
    title: "Pilot, measure, then expand",
    text: "Close with the phased roadmap. Yardi integration, policy review and assisted access are prerequisites for rollout.",
  },
];
const roadmap = [
  [
    "Centralize information",
    "Map stages in Yardi; establish baselines.",
    "Launch dashboard MVP for residents, APMs and leasing officers.",
    "Set targets and review monthly.",
    "Iterate using staff feedback and data.",
  ],
  [
    "Reduce pressure",
    "Define stable fixed-income eligibility with compliance.",
    "Gather resident input and draft policy.",
    "Pilot at 2–3 properties; track time and errors.",
    "Expand to eligible households after evaluation.",
  ],
  [
    "Start verification earlier",
    "Send employer requests alongside the recertification letter; check validity windows.",
    "Proposed two-attempt rule, subject to policy and compliance approval.",
    "Track unsuccessful verification against the reported 25% baseline.",
    "Consider third-party verification if the rate remains high.",
  ],
  [
    "Digitize with support",
    "Survey access and language needs.",
    "Assess Yardi portal options and requirements.",
    "Pilot document upload at one property.",
    "Expand status and eligible e-signatures; retain paper and required wet signatures.",
  ],
];

function App() {
  const [view, setView] = useState<View>("staff");
  const [filter, setFilter] = useState("All cases");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("RC-1842");
  const [attempts, setAttempts] = useState(2);
  const [responded, setResponded] = useState(false);
  const [docs, setDocs] = useState(initialDocs);
  const [activity, setActivity] = useState([
    "Dec 7 · Employer follow-up recorded; no response.",
    "Dec 2 · Employer request sent alongside recertification letter.",
  ]);
  const [notice, setNotice] = useState("");
  const [tour, setTour] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const activeCases = cases.map((c) =>
    c.id === "RC-1842" && responded
      ? {
          ...c,
          stage: "Review",
          action: "Review employer response",
          priority: "Staff review",
        }
      : c,
  );
  const currentCase = activeCases.find((c) => c.id === selected)!;
  const filtered = activeCases.filter(
    (c) =>
      (filter === "All cases" ||
        (filter === "Verification"
          ? c.stage === "Verification"
          : c.track === "Express candidate")) &&
      `${c.name} ${c.id} ${c.property} ${c.owner}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const received = docs.filter((d) => d.status !== "Needed").length;
  function reset() {
    setView("staff");
    setFilter("All cases");
    setQuery("");
    setSelected("RC-1842");
    setAttempts(2);
    setResponded(false);
    setDocs(initialDocs);
    setActivity([
      "Dec 7 · Employer follow-up recorded; no response.",
      "Dec 2 · Employer request sent alongside recertification letter.",
    ]);
    setMessages([]);
    setMessage("");
    setTour(null);
    setNotice("Demo reset to the original sample cases.");
  }
  function tourStep(index: number) {
    setTour(index);
    setView(steps[index].view);
    setSelected("RC-1842");
    setFilter("All cases");
    setQuery("");
  }
  return (
    <div className="app-shell">
      <div className="demo-banner">
        <span>
          <b>CHA staff walkthrough</b> · Fictional cases · No live Yardi
          connection
        </span>
        <button onClick={reset}>
          <RotateCcw size={13} /> Reset demo
        </button>
      </div>
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Building2 size={25} />
          </div>
          <div>
            <strong>Cambridge Housing Authority</strong>
            <span>Recertification workspace</span>
          </div>
        </div>
        <button className="outline" onClick={() => tourStep(0)}>
          Start 3-minute walkthrough <ArrowUpRight size={16} />
        </button>
      </header>
      <nav className="tabs" aria-label="Workspace views">
        {(
          [
            ["staff", "Staff workspace"],
            ["resident", "Resident experience"],
            ["roadmap", "Evidence & rollout"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            aria-current={view === id ? "page" : undefined}
            onClick={() => setView(id)}
          >
            {label}
          </button>
        ))}
      </nav>
      <main>
        {tour !== null && (
          <section className="tour" aria-label="Guided walkthrough">
            <div>
              <span className="eyebrow">Walkthrough · {tour + 1} of 4</span>
              <h2>{steps[tour].title}</h2>
              <p>{steps[tour].text}</p>
            </div>
            <div className="button-row">
              {tour > 0 && (
                <button className="outline" onClick={() => tourStep(tour - 1)}>
                  Back
                </button>
              )}
              <button
                className="primary"
                onClick={() =>
                  tour === 3 ? setTour(null) : tourStep(tour + 1)
                }
              >
                {tour === 3 ? "Finish" : "Next"} <ArrowRight size={15} />
              </button>
              <button className="text-button" onClick={() => setTour(null)}>
                Exit
              </button>
            </div>
          </section>
        )}
        {view === "staff" && (
          <>
            <section className="page-heading">
              <div>
                <span className="eyebrow">
                  Shared visibility. Clear next steps.
                </span>
                <h1>Keep recertification moving.</h1>
                <p>
                  Coordinate the work around each household, from the first
                  letter to the signed rent notice.
                </p>
              </div>
              <span className="snapshot">
                <Clock3 size={15} /> Sample snapshot · Dec 9, 2026
              </span>
            </section>
            <section className="metrics" aria-label="Report findings">
              <article>
                <span>On time or early</span>
                <strong>
                  70<span>%</span>
                </strong>
                <p>Recertifications, as reported</p>
              </article>
              <article className="metric-focus">
                <span>Unsuccessful verification</span>
                <strong>
                  25<span>%</span>
                </strong>
                <p>Requires an Unable to Obtain form</p>
              </article>
              <article>
                <span>Top reported bottleneck</span>
                <strong>
                  50<span>%</span>
                </strong>
                <p>Named verifying tenant information</p>
              </article>
              <article className="metric-note">
                <span>Why this workspace?</span>
                <h2>
                  Less chasing.
                  <br />
                  More clarity.
                </h2>
                <p>
                  Surface delays and coordinate support, not rank individual
                  staff.
                </p>
              </article>
            </section>
            <p className="source-note">
              Source: final project report, pp. 1–2. Staff survey N=17 plus
              interviews; these are reported findings, not live dashboard
              metrics.
            </p>
            <section className="workspace-grid">
              <section className="panel queue">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">Illustrative caseload</span>
                    <h2>Recertification queue</h2>
                  </div>
                  <span className="count">{filtered.length} cases</span>
                </div>
                <div className="queue-tools">
                  <div className="filters" aria-label="Filter cases">
                    {["All cases", "Verification", "Express candidates"].map(
                      (f) => (
                        <button
                          key={f}
                          aria-pressed={filter === f}
                          onClick={() => setFilter(f)}
                        >
                          {f}
                        </button>
                      ),
                    )}
                  </div>
                  <label className="search">
                    <Search size={16} />
                    <input
                      aria-label="Search cases"
                      placeholder="Search name, ID, property or owner"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </label>
                </div>
                <div className="case-list">
                  {filtered.map((c) => (
                    <button
                      className={`case-row ${selected === c.id ? "selected" : ""}`}
                      key={c.id}
                      onClick={() => setSelected(c.id)}
                      aria-pressed={selected === c.id}
                    >
                      <div className="case-title">
                        <strong>{c.name}</strong>
                        <span
                          className={`badge ${c.stage === "Verification" ? "amber" : ""}`}
                        >
                          {c.stage}
                        </span>
                      </div>
                      <span className="case-meta">
                        {c.id} · {c.property} · Due {c.due}
                      </span>
                      <div className="case-next">
                        <span>{c.action}</span>
                        <ArrowRight size={17} />
                      </div>
                      <span className="case-owner">
                        {c.owner}
                        {c.track !== "Standard"
                          ? " · Express candidate · eligibility unconfirmed"
                          : ""}
                      </span>
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <p className="empty">
                      No cases match. Try another search or select All cases.
                    </p>
                  )}
                </div>
              </section>
              <section className="panel case-detail" aria-label="Selected case">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">
                      {currentCase.id} · Sample case
                    </span>
                    <h2>{currentCase.name}</h2>
                  </div>
                  <span className="badge">{currentCase.priority}</span>
                </div>
                <div className="case-facts">
                  <div>
                    <span>Responsible team</span>
                    <strong>{currentCase.owner}</strong>
                  </div>
                  <div>
                    <span>Recertification due</span>
                    <strong>{currentCase.due}, 2026</strong>
                  </div>
                </div>
                {selected === "RC-1842" ? (
                  <>
                    <div className="focus-box">
                      <span className="eyebrow">Verification · Employer</span>
                      <h3>
                        {responded
                          ? "Response received. Review next."
                          : "Waiting on employer response"}
                      </h3>
                      <p>
                        {responded
                          ? "The APM still needs to review the response before this case can advance."
                          : "Resident documents and third-party verification are separate tasks. Follow up before this delay carries into review."}
                      </p>
                      <div className="attempts">
                        {[1, 2, 3].map((n) => (
                          <span key={n} className={n <= attempts ? "done" : ""}>
                            {n <= attempts ? <Check size={13} /> : n}
                          </span>
                        ))}
                        <b>{attempts} of 3 attempts logged</b>
                      </div>
                      <small>
                        Three-attempt process described in the report. The
                        proposed two-attempt approach is not enabled in this
                        demo.
                      </small>
                    </div>
                    <div className="button-row wrap">
                      <button
                        className="outline"
                        disabled={attempts >= 3 || responded}
                        onClick={() => {
                          setAttempts((a) => a + 1);
                          setActivity((a) => [
                            "Demo · Third employer contact attempt logged; no response.",
                            ...a,
                          ]);
                          setNotice(
                            "Third attempt recorded in this demo. No message was sent.",
                          );
                        }}
                      >
                        Log follow-up
                      </button>
                      <button
                        className="primary"
                        disabled={responded}
                        onClick={() => {
                          setResponded(true);
                          setActivity((a) => [
                            "Demo · Employer response received; queued for APM review.",
                            ...a,
                          ]);
                          setNotice(
                            "Sample response recorded. Maria’s case is now awaiting staff review.",
                          );
                        }}
                      >
                        Record sample response <ArrowRight size={15} />
                      </button>
                    </div>
                    {attempts === 3 && !responded && (
                      <p className="callout">
                        No response after three attempts: staff would review the
                        Unable to Obtain pathway described in the report,
                        including resident and CHA signatures. No form is
                        automatically approved.
                      </p>
                    )}
                    <h3 className="subheading">Verification activity</h3>
                    <ul className="activity">
                      {activity.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                    <button
                      className="text-button"
                      onClick={() => setView("resident")}
                    >
                      View Maria’s resident checklist <ArrowUpRight size={15} />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="focus-box">
                      <span className="eyebrow">
                        Next action · {currentCase.stage}
                      </span>
                      <h3>{currentCase.action}</h3>
                      <p>
                        {selected === "RC-1843"
                          ? "Fixed-income scenario for an express-lane pilot. Compliance must define eligibility before any household is fast-tracked."
                          : selected === "RC-1844"
                            ? "Tax-credit compliance review is a distinct handoff. Keep the responsible team and outstanding requirements visible."
                            : "Digital document receipt does not replace a required in-person visit or wet signature."}
                      </p>
                    </div>
                    <p className="detail-note">
                      This sample illustrates a different handoff. Use Maria’s
                      case to demonstrate verification actions.
                    </p>
                    <button
                      className="outline"
                      onClick={() => setSelected("RC-1842")}
                    >
                      Open verification example <ArrowRight size={15} />
                    </button>
                  </>
                )}
              </section>
            </section>
            <section className="handoff panel">
              <div>
                <span className="eyebrow">A shared process</span>
                <h2>Every handoff has an owner.</h2>
              </div>
              <ol>
                {[
                  "Letter & packet",
                  "Documents",
                  "Verification",
                  "Review / compliance",
                  "Signed rent notice",
                ].map((s, i) => (
                  <li key={s}>
                    <span>{i + 1}</span>
                    <strong>{s}</strong>
                    <small>
                      {
                        [
                          "APM + resident",
                          "Resident + APM",
                          "APM + third parties",
                          "Leasing / compliance",
                          "Resident + CHA",
                        ][i]
                      }
                    </small>
                  </li>
                ))}
              </ol>
              <p>
                Verification can start alongside the letter. Review and
                signature remain separate from document receipt.
              </p>
            </section>
          </>
        )}
        {view === "resident" && (
          <>
            <section className="page-heading">
              <div>
                <span className="eyebrow">
                  Resident experience · Maria Santos · Fictional household
                </span>
                <h1>Your next step, made clear.</h1>
                <p>
                  A household-specific checklist, visible progress and a way to
                  ask for help.
                </p>
              </div>
              <span className="badge">Long-term portal concept</span>
            </section>
            <section className="resident-hero">
              <div>
                <span className="eyebrow">Recertification · RC-1842</span>
                <h2>
                  {received === docs.length
                    ? "Your documents are ready for staff review."
                    : "Please add your current income documents."}
                </h2>
                <p>
                  Sample document deadline: Dec 14, 2026 · Recertification due:
                  Dec 18, 2026
                </p>
                <p>
                  Receiving your documents does not mean your recertification is
                  complete.
                </p>
              </div>
              <div className="resident-progress">
                <strong>
                  {received}/{docs.length}
                </strong>
                <span>items received or reviewed</span>
                <progress
                  value={received}
                  max={docs.length}
                  aria-label="Checklist items received or reviewed"
                />
              </div>
            </section>
            <div className="resident-grid">
              <section className="panel">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">Tailored to your household</span>
                    <h2>Your checklist</h2>
                  </div>
                  <FileCheck2 size={23} />
                </div>
                <p className="detail-note">
                  Illustrative requests only. Your APM would confirm the
                  documents and dates needed for your household.
                </p>
                {docs.map((d, i) => (
                  <article className="document" key={d.title}>
                    <div
                      className={`doc-icon ${d.status === "Needed" ? "pending" : ""}`}
                    >
                      <FileCheck2 size={20} />
                    </div>
                    <div>
                      <span className="eyebrow">{d.member}</span>
                      <h3>{d.title}</h3>
                      <p>{d.detail}</p>
                      <span
                        className={`badge ${d.status === "Needed" ? "amber" : ""}`}
                      >
                        {d.status}
                      </span>
                      {d.status === "Received" && (
                        <small>Awaiting staff review</small>
                      )}
                    </div>
                    <button
                      className="outline"
                      disabled={d.status !== "Needed"}
                      onClick={() => {
                        setDocs((items) =>
                          items.map((item, j) =>
                            j === i ? { ...item, status: "Received" } : item,
                          ),
                        );
                        setNotice(
                          "Sample document received in this demo. No file was uploaded.",
                        );
                      }}
                    >
                      {d.status === "Needed" ? (
                        "Add sample document"
                      ) : (
                        <>
                          <CheckCircle2 size={15} /> On file
                        </>
                      )}
                    </button>
                  </article>
                ))}
                <div className="callout">
                  <strong>What happens next?</strong>
                  <p>
                    {responded
                      ? "The employer response is with your APM for review."
                      : "CHA is following up with your employer. This is a staff task; you do not need to send the same document again."}{" "}
                    Your APM would confirm any additional requests and signature
                    arrangements.
                  </p>
                </div>
              </section>
              <aside className="panel">
                <span className="eyebrow">Stay connected</span>
                <h2>Ask your property team</h2>
                <p className="detail-note">
                  Sample message composer. Messages stay in this demo and are
                  not sent to CHA.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!message.trim()) return;
                    setMessages((m) => [...m, message.trim()]);
                    setMessage("");
                    setNotice(
                      "Sample message added locally. It was not sent to CHA.",
                    );
                  }}
                >
                  <label htmlFor="resident-message">Your question</label>
                  <textarea
                    id="resident-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="For example: I need help getting my income documents."
                    required
                  />
                  <button className="primary" disabled={!message.trim()}>
                    Add demo message <ArrowRight size={16} />
                  </button>
                </form>
                {messages.map((m, i) => (
                  <div className="message" key={i}>
                    <span className="eyebrow">Demo message · Not sent</span>
                    <p>{m}</p>
                  </div>
                ))}
                <div className="support">
                  <Users size={22} />
                  <h3>Keep a supported route open.</h3>
                  <p>
                    Paper packets, in-person help and language assistance remain
                    part of the proposed service. Required wet signatures still
                    need an appropriate appointment.
                  </p>
                </div>
              </aside>
            </div>
          </>
        )}
        {view === "roadmap" && (
          <>
            <section className="page-heading">
              <div>
                <span className="eyebrow">
                  From findings to a measured pilot
                </span>
                <h1>Start small. Learn. Expand.</h1>
                <p>
                  The report’s four recommendations, with the safeguards needed
                  to make them work.
                </p>
              </div>
              <span className="badge">
                Proposed roadmap · Not adopted policy
              </span>
            </section>
            <section className="evidence-grid">
              <article className="panel">
                <span className="eyebrow">The central finding</span>
                <h2>Verification is the biggest reported source of delay.</h2>
                <div className="bars">
                  {[
                    ["Verifying tenant information", 50],
                    ["Submitting correct documents", 27],
                    ["Other factors", 23],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div>
                        <span>{label}</span>
                        <b>{value}%</b>
                      </div>
                      <progress
                        value={Number(value)}
                        max={100}
                        aria-label={`${label}: ${value}%`}
                      />
                    </div>
                  ))}
                </div>
                <p className="source-note">
                  Share of respondents naming the factor most affecting on-time,
                  error-free recertifications. Percentages as reported; staff
                  survey N=17, report p. 1.
                </p>
              </article>
              <article className="panel">
                <span className="eyebrow">
                  Measure the process, not the person
                </span>
                <h2>Establish baselines before setting targets.</h2>
                <ul className="measure-list">
                  <li>On-time completion · report baseline: 70%</li>
                  <li>Unsuccessful verification · report baseline: 25%</li>
                  <li>Time at each handoff · establish baseline</li>
                  <li>Repeat requests and errors · establish baseline</li>
                  <li>Resident access and assistance needs · survey first</li>
                </ul>
                <p className="detail-note">
                  Proposed monthly review after baseline collection. No invented
                  targets or claims of improvement.
                </p>
              </article>
            </section>
            <section className="panel">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">
                    Implementation roadmap · Adapted from report p. 3
                  </span>
                  <h2>Four workstreams, phased over 24 months</h2>
                </div>
              </div>
              <div
                className="table-scroll"
                tabIndex={0}
                role="region"
                aria-label="Scrollable implementation roadmap"
              >
                <table>
                  <thead>
                    <tr>
                      {[
                        "Workstream",
                        "0–3 months",
                        "3–6 months",
                        "6–12 months",
                        "12–24 months",
                      ].map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {roadmap.map((row) => (
                      <tr key={row[0]}>
                        <th scope="row">{row[0]}</th>
                        {row.slice(1).map((cell) => (
                          <td key={cell}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="guardrails">
              {[
                [
                  "Connect to Yardi once",
                  "Avoid duplicate entry and stale data. Define a source of truth, role-based access and who can see resident information.",
                ],
                [
                  "Confirm policy before piloting",
                  "Express-lane criteria and fewer verification attempts need compliance review. Check document validity and define a fallback.",
                ],
                [
                  "Keep assistance available",
                  "Test with elderly, limited-English and low-internet households. Retain paper, staff assistance and required wet signatures.",
                ],
              ].map(([title, body]) => (
                <article className="panel" key={title}>
                  <CheckCircle2 size={22} />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </section>
            <p className="source-note">
              Source: Cambridge Housing Authority Recertification Redesign Final
              Report · Toby Arment, TJ Cha, Lauren Mitchell and Emma Voligny ·
              pp. 1–3. This prototype demonstrates recommendations; it does not
              implement Yardi integration, access control, document storage or
              policy changes.
            </p>
          </>
        )}
        <div className="live-status" role="status" aria-live="polite">
          {notice}
        </div>
      </main>
      <footer>
        <span>CHA recertification redesign · Staff discussion prototype</span>
        <span>Sample data only · Changes reset on refresh</span>
      </footer>
    </div>
  );
}
export default App;
