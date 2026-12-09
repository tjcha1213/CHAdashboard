import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  Building2,
  UserRound,
  Users,
  UploadCloud,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Search,
  ArrowLeft,
  FolderOpen,
  Eye,
  X,
  MessageCircle,
  Send,
  Download,
  Trash2,
} from "lucide-react";

type DocStatus = "Needed" | "Submitted" | "Approved" | "Needs correction";
type Stage =
  "Documents" | "Verification" | "Officer review" | "Signature" | "Complete";
type Doc = {
  id: string;
  title: string;
  description: string;
  member: string;
  status: DocStatus;
  name?: string;
  url?: string;
  mime?: string;
  feedback?: string;
};
type Partner = {
  id: string;
  name: string;
  role: string;
  contact: string;
  member: string;
  request: string;
  status:
    "Not requested" | "Awaiting response" | "Response received" | "Verified";
  attempts: number;
  updated: string;
  due: string;
};
type Application = {
  id: string;
  name: string;
  program: string;
  type: string;
  property: string;
  household: number;
  due: string;
  owner: string;
  officer: string;
  stage: Stage;
  docs: Doc[];
  partners: Partner[];
  activity: string[];
  notes: string[];
  messages: { from: "Applicant" | "CHA"; text: string }[];
};
const stages: Stage[] = [
  "Documents",
  "Verification",
  "Officer review",
  "Signature",
  "Complete",
];
const makeDocs = (name: string, ready = false): Doc[] => [
  {
    id: "identity",
    title: "Photo ID",
    description: "Government-issued identification for the primary applicant.",
    member: name,
    status: "Approved",
    name: "photo-id.pdf",
  },
  {
    id: "income",
    title: "Proof of income",
    description:
      "Current pay stubs or benefit letter for the period requested by your property team.",
    member: name,
    status: ready ? "Approved" : "Needed",
    name: ready ? "income-statement.pdf" : undefined,
  },
  {
    id: "household",
    title: "Household information",
    description: "Review household members and report any changes.",
    member: "All household members",
    status: ready ? "Approved" : "Submitted",
    name: "household-information.pdf",
  },
];
const initialApplications: Application[] = [
  {
    id: "CHA-2026-1842",
    name: "Maria Santos",
    program: "Public Housing",
    type: "Recertification",
    property: "Property A · Unit 204",
    household: 3,
    due: "Dec 18, 2026",
    owner: "Alicia · Property team A",
    officer: "Jordan · Leasing officer",
    stage: "Verification",
    docs: makeDocs("Maria Santos"),
    partners: [
      {
        id: "employer",
        name: "Sample employer · Payroll",
        role: "Employer verification",
        contact: "payroll@example.com",
        member: "Maria Santos",
        request: "Confirm current employment and earnings",
        status: "Awaiting response",
        attempts: 2,
        updated: "Dec 7",
        due: "Dec 12, 2026",
      },
      {
        id: "school",
        name: "Sample college · Student services",
        role: "Student verification",
        contact: "students@example.com",
        member: "Alex Santos",
        request:
          "Confirm student information requested for adult household member",
        status: "Awaiting response",
        attempts: 1,
        updated: "Dec 5",
        due: "Dec 14, 2026",
      },
      {
        id: "bank",
        name: "Sample bank · Verification team",
        role: "Asset verification",
        contact: "verification@example.com",
        member: "Maria Santos",
        request: "Confirm requested asset information",
        status: "Verified",
        attempts: 1,
        updated: "Dec 6",
        due: "Dec 12, 2026",
      },
    ],
    activity: [
      "Dec 7 · Property team followed up with employer.",
      "Dec 5 · Household information received.",
    ],
    notes: [
      "Confirm employer response before forwarding income verification to the leasing officer.",
    ],
    messages: [
      {
        from: "CHA",
        text: "Please add your current income documents. We are following up with your employer separately.",
      },
    ],
  },
  {
    id: "CHA-2026-1843",
    name: "James Chen",
    program: "Housing Choice Voucher",
    type: "Application",
    property: "Voucher program",
    household: 1,
    due: "Dec 21, 2026",
    owner: "Morgan · Voucher team",
    officer: "Taylor · Voucher officer",
    stage: "Documents",
    docs: makeDocs("James Chen"),
    partners: [
      {
        id: "benefits",
        name: "Sample benefits administrator",
        role: "Benefit verification",
        contact: "benefits@example.com",
        member: "James Chen",
        request: "Confirm current benefit income",
        status: "Not requested",
        attempts: 0,
        updated: "Not started",
        due: "Dec 16, 2026",
      },
    ],
    activity: ["Dec 8 · Application packet opened."],
    notes: [],
    messages: [],
  },
  {
    id: "CHA-2026-1844",
    name: "Elena Rivera",
    program: "Public Housing · Tax credit",
    type: "Recertification",
    property: "Property B · Unit 108",
    household: 2,
    due: "Dec 23, 2026",
    owner: "Sam · Property team B",
    officer: "Jordan · Leasing officer",
    stage: "Officer review",
    docs: makeDocs("Elena Rivera", true),
    partners: [
      {
        id: "compliance",
        name: "Sample compliance reviewer",
        role: "Tax-credit compliance",
        contact: "compliance@example.com",
        member: "Household",
        request: "Review tax-credit recertification packet",
        status: "Awaiting response",
        attempts: 1,
        updated: "Dec 8",
        due: "Dec 18, 2026",
      },
    ],
    activity: ["Dec 8 · Packet forwarded for compliance review."],
    notes: [],
    messages: [],
  },
  {
    id: "CHA-2026-1845",
    name: "David Brooks",
    program: "Public Housing",
    type: "Recertification",
    property: "Property C · Unit 302",
    household: 1,
    due: "Dec 28, 2026",
    owner: "Lee · Property team C",
    officer: "Casey · Leasing officer",
    stage: "Signature",
    docs: makeDocs("David Brooks", true),
    partners: [],
    activity: ["Dec 8 · Review completed; signature appointment needed."],
    notes: ["Arrange required wet signature with resident."],
    messages: [
      {
        from: "CHA",
        text: "Your packet is ready for the signature step. Please contact your property team to arrange an appointment.",
      },
    ],
  },
];
function App() {
  const [applications, setApplications] = useState(initialApplications);
  const [portal, setPortal] = useState<"applicant" | "staff">("applicant");
  const [applicantId, setApplicantId] = useState(initialApplications[0].id);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState("All statuses");
  const [ownerFilter, setOwnerFilter] = useState("All teams");
  const [detailTab, setDetailTab] = useState("Overview");
  const [preview, setPreview] = useState<{
    doc: Doc;
    name: string;
    applicationId: string;
  } | null>(null);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const inputs = useRef<Record<string, HTMLInputElement | null>>({});
  const applicant = applications.find((a) => a.id === applicantId)!;
  const selected = applications.find((a) => a.id === selectedId);
  const filtered = applications.filter(
    (a) =>
      (stageFilter === "All statuses" || a.stage === stageFilter) &&
      (ownerFilter === "All teams" || a.owner === ownerFilter) &&
      `${a.name} ${a.id} ${a.property} ${a.officer} ${a.program}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  function update(
    id: string,
    fn: (a: Application) => Application,
    event: string,
  ) {
    setApplications((items) =>
      items.map((a) =>
        a.id === id
          ? { ...fn(a), activity: [`Today · ${event}`, ...a.activity] }
          : a,
      ),
    );
    setNotice(event);
  }
  function updateDoc(
    id: string,
    docId: string,
    fn: (d: Doc) => Doc,
    event: string,
  ) {
    update(
      id,
      (a) => ({ ...a, docs: a.docs.map((d) => (d.id === docId ? fn(d) : d)) }),
      event,
    );
  }
  function upload(a: Application, d: Doc, file?: File) {
    if (!file) return;
    if (
      !["application/pdf", "image/jpeg", "image/png"].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    ) {
      setNotice("Choose a PDF, JPG or PNG smaller than 10 MB.");
      return;
    }
    const url = URL.createObjectURL(file);
    updateDoc(
      a.id,
      d.id,
      (item) => ({
        ...item,
        name: file.name,
        url,
        mime: file.type,
        status: "Submitted",
        feedback: undefined,
      }),
      `${d.title} submitted for staff review.`,
    );
  }
  function openCase(id: string) {
    setSelectedId(id);
    setDetailTab("Overview");
    setNote("");
    setMessage("");
  }
  function documentList(a: Application, staff: boolean) {
    return (
      <div className="simple-doc-list">
        {a.docs.map((d) => (
          <article
            className={`simple-doc ${d.status === "Needed" || d.status === "Needs correction" ? "needed" : d.status === "Approved" ? "approved" : "uploaded"}`}
            key={d.id}
          >
            <div className="doc-status-icon">
              <FileCheck2 size={20} />
            </div>
            <div className="doc-main">
              <span>{d.member}</span>
              <h4>{d.title}</h4>
              <p>{d.description}</p>
              <small>{d.name ?? "Document not yet provided"}</small>
              {d.feedback && (
                <p className="feedback">
                  <b>Staff request:</b> {d.feedback}
                </p>
              )}
            </div>
            <div className="doc-actions">
              <strong>{d.status}</strong>
              {d.name && (
                <button
                  onClick={() =>
                    setPreview({ doc: d, name: a.name, applicationId: a.id })
                  }
                >
                  <Eye size={15} /> View file
                </button>
              )}
              {staff ? (
                <>
                  <label className="sr-only" htmlFor={`${a.id}-${d.id}`}>
                    Review {d.title}
                  </label>
                  <select
                    id={`${a.id}-${d.id}`}
                    value={d.status}
                    onChange={(e) =>
                      updateDoc(
                        a.id,
                        d.id,
                        (item) => ({
                          ...item,
                          status: e.target.value as DocStatus,
                        }),
                        `${d.title}: ${e.target.value}.`,
                      )
                    }
                  >
                    <option>Needed</option>
                    <option disabled={!d.name}>Submitted</option>
                    <option disabled={!d.name}>Approved</option>
                    <option>Needs correction</option>
                  </select>
                  <label className="sr-only" htmlFor={`feedback-${d.id}`}>
                    Correction instructions for {d.title}
                  </label>
                  <input
                    id={`feedback-${d.id}`}
                    className="feedback-input"
                    placeholder="Instructions for applicant"
                    defaultValue={d.feedback ?? ""}
                    key={`${a.id}-${d.id}-feedback`}
                    onBlur={(e) => {
                      if (e.target.value !== (d.feedback ?? ""))
                        updateDoc(
                          a.id,
                          d.id,
                          (item) => ({ ...item, feedback: e.target.value }),
                          `Instructions updated for ${d.title}.`,
                        );
                    }}
                  />
                </>
              ) : (
                <>
                  <input
                    ref={(el) => {
                      inputs.current[d.id] = el;
                    }}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    aria-label={`Upload ${d.title}`}
                    onChange={(e) => {
                      upload(a, d, e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                  <button onClick={() => inputs.current[d.id]?.click()}>
                    <UploadCloud size={15} />
                    {d.name ? "Replace" : "Upload"}
                  </button>
                  {d.name && d.status !== "Approved" && (
                    <button
                      aria-label={`Remove ${d.title}`}
                      onClick={() =>
                        updateDoc(
                          a.id,
                          d.id,
                          (item) => ({
                            ...item,
                            name: undefined,
                            url: undefined,
                            mime: undefined,
                            status: "Needed",
                          }),
                          `${d.title} removed.`,
                        )
                      }
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    );
  }
  function timeline(a: Application) {
    return (
      <section className="panel process-panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Application process</span>
            <h3>Current status: {a.stage}</h3>
          </div>
        </div>
        <div className="process-steps">
          {stages.map((s, i) => (
            <article
              key={s}
              className={
                i < stages.indexOf(a.stage) || a.stage === "Complete"
                  ? "complete"
                  : s === a.stage
                    ? "current"
                    : "upcoming"
              }
            >
              <span>
                {i < stages.indexOf(a.stage) || a.stage === "Complete" ? (
                  <CheckCircle2 size={16} />
                ) : (
                  i + 1
                )}
              </span>
              <strong>{s}</strong>
              <small>
                {
                  [
                    "Applicant & property team",
                    "CHA & third parties",
                    "Assigned officer",
                    "Applicant & CHA",
                    "File closed",
                  ][i]
                }
              </small>
            </article>
          ))}
        </div>
        <p className="helper">
          Document receipt and third-party verification are tracked separately.
          CHA staff update the application stage.
        </p>
      </section>
    );
  }
  function messages(a: Application, staff: boolean) {
    return (
      <section className="panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Applicant communication</span>
            <h3>
              <MessageCircle size={18} /> Messages
            </h3>
          </div>
        </div>
        <div className="message-list">
          {a.messages.length ? (
            a.messages.map((m, i) => (
              <article key={i} className={m.from === "CHA" ? "from-cha" : ""}>
                <b>{m.from === "CHA" ? "CHA property team" : a.name}</b>
                <p>{m.text}</p>
              </article>
            ))
          ) : (
            <p className="helper">No messages yet.</p>
          )}
        </div>
        <form
          className="message-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!message.trim()) return;
            update(
              a.id,
              (item) => ({
                ...item,
                messages: [
                  ...item.messages,
                  { from: staff ? "CHA" : "Applicant", text: message.trim() },
                ],
              }),
              "Message added to application.",
            );
            setMessage("");
          }}
        >
          <label htmlFor="message">
            {staff ? "Message to applicant" : "Message your property team"}
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            required
          />
          <button className="primary-button" disabled={!message.trim()}>
            <Send size={16} /> Send message
          </button>
        </form>
        <p className="helper">
          Messages are shared between the two demo views only.
        </p>
      </section>
    );
  }
  return (
    <main className="app-shell">
      <div className="dashboard">
        <div className="demo-line">
          MVP preview · Fictional records · No live CHA connection · Changes
          last until refresh
        </div>
        <header className="topbar">
          <div>
            <h1>CAMBRIDGE HOUSING AUTHORITY</h1>
            <p className="helper">Application & recertification dashboard</p>
          </div>
          <div className="portal-switch" aria-label="Portal view">
            <button
              aria-pressed={portal === "applicant"}
              onClick={() => {
                setPortal("applicant");
                setMessage("");
              }}
            >
              <UserRound size={17} /> Applicant portal
            </button>
            <button
              aria-pressed={portal === "staff"}
              onClick={() => {
                setPortal("staff");
                setMessage("");
              }}
            >
              <Building2 size={17} /> CHA staff & officers
            </button>
          </div>
        </header>
        <div role="status" className={`notice ${notice ? "visible" : ""}`}>
          {notice}
        </div>
        {portal === "applicant" ? (
          <>
            <div className="portal-heading">
              <h2>My applications</h2>
              <label>
                Preview applicant{" "}
                <select
                  value={applicantId}
                  onChange={(e) => {
                    setApplicantId(e.target.value);
                    setMessage("");
                  }}
                >
                  {applications.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <section className="hero simple-hero">
              <div className="hero-main">
                <span className="status-pill">
                  {applicant.id} · {applicant.type}
                </span>
                <h2>Welcome, {applicant.name.split(" ")[0]}</h2>
                <p>
                  {
                    applicant.docs.filter(
                      (d) =>
                        d.status === "Needed" ||
                        d.status === "Needs correction",
                    ).length
                  }{" "}
                  document(s) need your attention. Track your application and
                  keep your documents together.
                </p>
                <div className="hero-actions">
                  <button
                    onClick={() =>
                      document
                        .getElementById("checklist")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    <UploadCloud size={18} /> Review documents
                  </button>
                  <button
                    className="secondary"
                    onClick={() =>
                      document
                        .getElementById("applicant-messages")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    <Send size={18} /> Message CHA
                  </button>
                </div>
              </div>
              <aside className="quick-card">
                <strong>
                  {
                    applicant.docs.filter(
                      (d) =>
                        d.status === "Approved" || d.status === "Submitted",
                    ).length
                  }
                  /{applicant.docs.length}
                </strong>
                <span>documents received</span>
                <div
                  className="mini-progress"
                  style={
                    {
                      "--progress": `${(applicant.docs.filter((d) => d.status === "Approved" || d.status === "Submitted").length / applicant.docs.length) * 100}%`,
                    } as CSSProperties
                  }
                >
                  <i />
                </div>
                <small>Due {applicant.due}</small>
                <small>Received documents still require staff review.</small>
              </aside>
            </section>
            {timeline(applicant)}
            <section className="content-grid">
              <section className="panel">
                <div className="panel-heading">
                  <div>
                    <span className="eyebrow">Your application</span>
                    <h3>{applicant.program}</h3>
                  </div>
                  <b>{applicant.stage}</b>
                </div>
                <dl className="facts">
                  <div>
                    <dt>Application type</dt>
                    <dd>{applicant.type}</dd>
                  </div>
                  <div>
                    <dt>Property / program</dt>
                    <dd>{applicant.property}</dd>
                  </div>
                  <div>
                    <dt>Your property team</dt>
                    <dd>{applicant.owner}</dd>
                  </div>
                  <div>
                    <dt>Assigned officer</dt>
                    <dd>{applicant.officer}</dd>
                  </div>
                </dl>
              </section>
              <section className="panel">
                <span className="eyebrow">What CHA is working on</span>
                <h3>Verification & review</h3>
                <p className="helper">
                  {
                    applicant.partners.filter((p) => p.status !== "Verified")
                      .length
                  }{" "}
                  external request(s) remain open. Your team will contact you if
                  more information is needed.
                </p>
                <p className="helper">
                  Need help? Use messages to ask about paper submission,
                  language assistance or an appointment.
                </p>
              </section>
            </section>
            <section id="checklist" className="panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">Next steps</span>
                  <h3>Document checklist</h3>
                </div>
                <span className="helper">PDF, JPG or PNG · Up to 10 MB</span>
              </div>
              {documentList(applicant, false)}
            </section>
            <div id="applicant-messages">{messages(applicant, false)}</div>
          </>
        ) : (
          <>
            <div className="portal-heading">
              <div>
                <span className="eyebrow">CHA staff & officers</span>
                <h2>
                  {selected ? "Application file" : "Applications workspace"}
                </h2>
              </div>
              {selected && (
                <button
                  className="secondary-button"
                  onClick={() => setSelectedId(null)}
                >
                  <ArrowLeft size={16} /> All applications
                </button>
              )}
            </div>
            {!selected ? (
              <>
                <section className="metrics staff-metrics">
                  {[
                    [FolderOpen, applications.length, "Application files"],
                    [
                      UploadCloud,
                      applications.filter((a) =>
                        a.docs.some(
                          (d) =>
                            d.status === "Needed" ||
                            d.status === "Needs correction",
                        ),
                      ).length,
                      "Awaiting documents",
                    ],
                    [
                      Clock3,
                      applications.reduce(
                        (n, a) =>
                          n +
                          a.partners.filter(
                            (p) => p.status === "Awaiting response",
                          ).length,
                        0,
                      ),
                      "Third-party responses pending",
                    ],
                    [
                      FileCheck2,
                      applications.filter((a) => a.stage === "Officer review")
                        .length,
                      "Officer review",
                    ],
                  ].map(([Icon, n, label]) => {
                    const I = Icon as typeof FolderOpen;
                    return (
                      <article key={String(label)}>
                        <I size={25} />
                        <strong>{String(n)}</strong>
                        <span>{String(label)}</span>
                      </article>
                    );
                  })}
                </section>
                <section className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">Application directory</span>
                      <h3>Find and open a file</h3>
                    </div>
                    <b>{filtered.length} results</b>
                  </div>
                  <div className="directory-toolbar">
                    <label className="search-box">
                      <Search size={18} />
                      <input
                        aria-label="Search applications"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search applicant, file ID, property or officer"
                      />
                    </label>
                    <select
                      aria-label="Filter application status"
                      value={stageFilter}
                      onChange={(e) => setStageFilter(e.target.value)}
                    >
                      <option>All statuses</option>
                      {stages.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter assigned team"
                      value={ownerFilter}
                      onChange={(e) => setOwnerFilter(e.target.value)}
                    >
                      <option>All teams</option>
                      {applications.map((a) => (
                        <option key={a.id}>{a.owner}</option>
                      ))}
                    </select>
                  </div>
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          {[
                            "Applicant / file",
                            "Program",
                            "Status",
                            "Assigned team",
                            "Due",
                            "Third parties",
                            "",
                          ].map((t, i) => (
                            <th key={i}>{t}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((a) => (
                          <tr key={a.id}>
                            <td>
                              <strong>{a.name}</strong>
                              <small>{a.id}</small>
                            </td>
                            <td>
                              {a.program}
                              <small>{a.type}</small>
                            </td>
                            <td>
                              <span className="status-badge">{a.stage}</span>
                            </td>
                            <td>
                              {a.owner}
                              <small>{a.officer}</small>
                            </td>
                            <td>{a.due}</td>
                            <td>
                              {
                                a.partners.filter(
                                  (p) => p.status !== "Verified",
                                ).length
                              }{" "}
                              open / {a.partners.length} linked
                            </td>
                            <td>
                              <button
                                className="primary-button"
                                onClick={() => openCase(a.id)}
                                aria-label={`Open file for ${a.name}`}
                              >
                                <FolderOpen size={15} /> Open file
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {!filtered.length && (
                    <p className="empty">
                      No matching applications. Adjust your search or filters.
                    </p>
                  )}
                </section>
              </>
            ) : (
              <>
                <section className="file-header panel">
                  <div>
                    <span className="eyebrow">
                      {selected.id} · {selected.type}
                    </span>
                    <h2>{selected.name}</h2>
                    <p>
                      {selected.program} · {selected.property} · Household of{" "}
                      {selected.household}
                    </p>
                  </div>
                  <label>
                    Application status
                    <select
                      value={selected.stage}
                      onChange={(e) =>
                        update(
                          selected.id,
                          (a) => ({ ...a, stage: e.target.value as Stage }),
                          `Application stage changed to ${e.target.value}.`,
                        )
                      }
                    >
                      {stages.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                </section>
                <nav
                  className="file-tabs"
                  aria-label="Application file sections"
                >
                  {[
                    "Overview",
                    "Documents",
                    "Third parties",
                    "Notes & activity",
                    "Messages",
                  ].map((t) => (
                    <button
                      key={t}
                      aria-current={detailTab === t ? "page" : undefined}
                      onClick={() => {
                        setDetailTab(t);
                        setMessage("");
                      }}
                    >
                      {t}
                      {t === "Documents"
                        ? ` (${selected.docs.length})`
                        : t === "Third parties"
                          ? ` (${selected.partners.length})`
                          : ""}
                    </button>
                  ))}
                </nav>
                {detailTab === "Overview" && (
                  <>
                    {timeline(selected)}
                    <section className="content-grid">
                      <section className="panel">
                        <div className="panel-heading">
                          <h3>Application details</h3>
                          <Users size={20} />
                        </div>
                        <dl className="facts">
                          <div>
                            <dt>Household</dt>
                            <dd>{selected.household} members</dd>
                          </div>
                          <div>
                            <dt>Deadline</dt>
                            <dd>{selected.due}</dd>
                          </div>
                          <div>
                            <dt>Property team</dt>
                            <dd>{selected.owner}</dd>
                          </div>
                          <div>
                            <dt>Leasing / program officer</dt>
                            <dd>{selected.officer}</dd>
                          </div>
                        </dl>
                        <label className="field-label">
                          Assign officer
                          <select
                            value={selected.officer}
                            onChange={(e) =>
                              update(
                                selected.id,
                                (a) => ({ ...a, officer: e.target.value }),
                                "Assigned officer updated.",
                              )
                            }
                          >
                            {[
                              ...new Set(applications.map((a) => a.officer)),
                            ].map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        </label>
                      </section>
                      <section className="panel">
                        <div className="panel-heading">
                          <h3>Outstanding work</h3>
                        </div>
                        <div className="summary-list">
                          <button
                            className="work-item"
                            onClick={() => setDetailTab("Documents")}
                          >
                            <UploadCloud size={20} />
                            <span>
                              <strong>
                                {
                                  selected.docs.filter(
                                    (d) => d.status !== "Approved",
                                  ).length
                                }{" "}
                                documents to collect or review
                              </strong>
                              <small>Open document checklist</small>
                            </span>
                          </button>
                          <button
                            className="work-item"
                            onClick={() => setDetailTab("Third parties")}
                          >
                            <Clock3 size={20} />
                            <span>
                              <strong>
                                {
                                  selected.partners.filter(
                                    (p) => p.status !== "Verified",
                                  ).length
                                }{" "}
                                third-party requests open
                              </strong>
                              <small>
                                Open verification and compliance tracker
                              </small>
                            </span>
                          </button>
                        </div>
                      </section>
                    </section>
                  </>
                )}
                {detailTab === "Documents" && (
                  <section className="panel">
                    <div className="panel-heading">
                      <div>
                        <span className="eyebrow">
                          Individual application documents
                        </span>
                        <h3>Files & review</h3>
                      </div>
                    </div>
                    <p className="helper">
                      Open a file, update its review status, or add instructions
                      for the applicant. Instructions save when you leave the
                      field.
                    </p>
                    {documentList(selected, true)}
                  </section>
                )}
                {detailTab === "Third parties" && (
                  <section className="panel">
                    <div className="panel-heading">
                      <div>
                        <span className="eyebrow">
                          Organizations working on this application
                        </span>
                        <h3>Verification & compliance partners</h3>
                      </div>
                      <b>{selected.partners.length} linked</b>
                    </div>
                    <p className="helper">
                      Track the household member, request, contact attempts and
                      response for each partner. Contact details shown here are
                      fictional.
                    </p>
                    {selected.partners.length ? (
                      selected.partners.map((p) => (
                        <article className="partner-card" key={p.id}>
                          <div className="partner-heading">
                            <div>
                              <span className="eyebrow">{p.role}</span>
                              <h3>{p.name}</h3>
                              <p>{p.contact}</p>
                            </div>
                            <span className="status-badge">{p.status}</span>
                          </div>
                          <dl className="facts">
                            <div>
                              <dt>Household member</dt>
                              <dd>{p.member}</dd>
                            </div>
                            <div>
                              <dt>Request</dt>
                              <dd>{p.request}</dd>
                            </div>
                            <div>
                              <dt>Follow-up due</dt>
                              <dd>{p.due}</dd>
                            </div>
                            <div>
                              <dt>Last activity</dt>
                              <dd>
                                {p.updated} · {p.attempts} contact attempt(s)
                              </dd>
                            </div>
                          </dl>
                          <div className="partner-actions">
                            <label>
                              Request status
                              <select
                                aria-label={`Status for ${p.name}`}
                                value={p.status}
                                onChange={(e) =>
                                  update(
                                    selected.id,
                                    (a) => ({
                                      ...a,
                                      partners: a.partners.map((item) =>
                                        item.id === p.id
                                          ? {
                                              ...item,
                                              status: e.target
                                                .value as Partner["status"],
                                              updated: "Today",
                                            }
                                          : item,
                                      ),
                                    }),
                                    `${p.name}: ${e.target.value}.`,
                                  )
                                }
                              >
                                {[
                                  "Not requested",
                                  "Awaiting response",
                                  "Response received",
                                  "Verified",
                                ].map((s) => (
                                  <option key={s}>{s}</option>
                                ))}
                              </select>
                            </label>
                            <button
                              className="secondary-button"
                              disabled={p.status === "Verified"}
                              onClick={() =>
                                update(
                                  selected.id,
                                  (a) => ({
                                    ...a,
                                    partners: a.partners.map((item) =>
                                      item.id === p.id
                                        ? {
                                            ...item,
                                            attempts: item.attempts + 1,
                                            updated: "Today",
                                            status:
                                              item.status === "Not requested"
                                                ? "Awaiting response"
                                                : item.status,
                                          }
                                        : item,
                                    ),
                                  }),
                                  `Contact attempt logged for ${p.name}.`,
                                )
                              }
                            >
                              Log contact attempt
                            </button>
                          </div>
                        </article>
                      ))
                    ) : (
                      <p className="empty">
                        No third parties are linked to this application.
                      </p>
                    )}
                  </section>
                )}
                {detailTab === "Notes & activity" && (
                  <div className="content-grid">
                    <section className="panel">
                      <h3>Internal staff notes</h3>
                      <p className="helper">
                        Visible in the staff workspace only.
                      </p>
                      <form
                        className="message-form"
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!note.trim()) return;
                          update(
                            selected.id,
                            (a) => ({ ...a, notes: [note.trim(), ...a.notes] }),
                            "Internal staff note added.",
                          );
                          setNote("");
                        }}
                      >
                        <label htmlFor="staff-note">Add a note</label>
                        <textarea
                          id="staff-note"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          rows={3}
                          required
                        />
                        <button
                          className="primary-button"
                          disabled={!note.trim()}
                        >
                          Save note
                        </button>
                      </form>
                      {selected.notes.map((n, i) => (
                        <p className="staff-note" key={i}>
                          {n}
                        </p>
                      ))}
                    </section>
                    <section className="panel activity-panel">
                      <h3>Application activity</h3>
                      {selected.activity.map((a, i) => (
                        <p className="staff-note" key={i}>
                          {a}
                        </p>
                      ))}
                    </section>
                  </div>
                )}
                {detailTab === "Messages" && messages(selected, true)}
              </>
            )}
          </>
        )}
        <footer className="mvp-footer">
          Cambridge Housing Authority · Applicant and staff workspace MVP
        </footer>
      </div>
      {preview && (
        <div
          className="file-overlay"
          onKeyDown={(e) => {
            if (e.key === "Escape") setPreview(null);
          }}
        >
          <section
            className="file-viewer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="file-title"
          >
            <header>
              <div>
                <span className="eyebrow">
                  {preview.applicationId} · {preview.name}
                </span>
                <h3 id="file-title">{preview.doc.name}</h3>
              </div>
              <button
                className="icon-button"
                autoFocus
                aria-label="Close file preview"
                onClick={() => setPreview(null)}
              >
                <X size={20} />
              </button>
            </header>
            {preview.doc.url ? (
              <>
                {preview.doc.mime === "application/pdf" ? (
                  <iframe src={preview.doc.url} title={preview.doc.title} />
                ) : (
                  <img src={preview.doc.url} alt={preview.doc.title} />
                )}
                <a
                  className="primary-button"
                  href={preview.doc.url}
                  download={preview.doc.name}
                >
                  <Download size={16} /> Download file
                </a>
              </>
            ) : (
              <div className="sample-document">
                <FileCheck2 size={42} />
                <span className="eyebrow">Sample document record</span>
                <h2>{preview.doc.title}</h2>
                <p>{preview.doc.description}</p>
                <dl className="facts">
                  <div>
                    <dt>Applicant</dt>
                    <dd>{preview.name}</dd>
                  </div>
                  <div>
                    <dt>Household member</dt>
                    <dd>{preview.doc.member}</dd>
                  </div>
                  <div>
                    <dt>Review status</dt>
                    <dd>{preview.doc.status}</dd>
                  </div>
                </dl>
                <p>
                  This seeded record has no attached personal document. Upload a
                  test PDF or image in the applicant portal to preview its
                  actual contents here.
                </p>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
export default App;
