import {
  LanguageContext, languages, initialLanguage, localize, translate, formatDateTime,
} from "./i18n";
import type { Language } from "./i18n";
import PropertyPhoto from "./PropertyPhoto";
import PropertyMap from "./PropertyMap";
import { properties } from "./properties";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import {
  Bell,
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
  Plus,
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
type Reminder = {
  custom?: boolean;
  id: string;
  from: "Applicant" | "CHA";
  sender: string;
  recipient: string;
  topic: string;
  text: string;
  sentAt: string;
  acknowledgedAt?: string;
};
type ReminderDraft = {
  custom?: boolean;
  applicationId: string;
  from: "Applicant" | "CHA";
  recipient: string;
  topic: string;
  text: string;
};
type Application = {
  reminders?: Reminder[];
  year: number;
  applicantKey: string;
  opened: string;
  closed?: string;
  id: string;
  name: string;
  email?: string;
  phone?: string;
  program: string;
  type: string;
  property: string;
  propertyId: string;
  household: number;
  due: string;
  owner: string;
  officer: string;
  stage: Stage;
  docs: Doc[];
  partners: Partner[];
  activity: string[];
  notes: string[];
  userNotes?: string[];
  messages: { from: "Applicant" | "CHA"; text: string; original?: boolean }[];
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
const baseApplications: Omit<
  Application,
  "year" | "applicantKey" | "opened" | "propertyId"
>[] = [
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
        name: "Employer · Payroll",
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
        name: "College · Student services",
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
        name: "Bank · Verification team",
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
        name: "Benefits administrator",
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
        name: "Compliance reviewer",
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
// Deterministic, entirely fictional records. Each household has a separate historical file.
const firstNames = [
  "Avery",
  "Riley",
  "Jordan",
  "Casey",
  "Morgan",
  "Taylor",
  "Cameron",
  "Quinn",
  "Drew",
  "Reese",
  "Skyler",
  "Parker",
];
const lastNames = [
  "Bennett",
  "Foster",
  "Hayes",
  "Kim",
  "Patel",
  "Reed",
  "Ellis",
  "Nguyen",
  "Ortiz",
  "Walsh",
];
const currentApplications: Application[] = [
  ...baseApplications.map((a, i) => ({
    ...a,
    year: 2026,
    propertyId: properties[i % properties.length].id,
    applicantKey: `resident-${i + 1}`,
    opened: "Dec 2, 2026",
  })),
  ...Array.from({ length: 116 }, (_, i): Application => {
    const name = `${firstNames[Math.floor(i / 10)]} ${lastNames[i % 10]}`;
    const template = baseApplications[i % 4];
    const stage = stages[i % stages.length];
    const ready = ["Officer review", "Signature", "Complete"].includes(stage);
    return {
      ...template,
      id: `CHA-2026-${2000 + i}`,
      applicantKey: `resident-${i + 5}`,
      year: 2026,
      opened: "Nov 2, 2026",
      closed: stage === "Complete" ? "Dec 8, 2026" : undefined,
      name,
      household: 1 + (i % 5),
      stage,
      due: `Dec ${12 + (i % 17)}, 2026`,
      propertyId: properties[(i + 4) % properties.length].id,
      property:
        template.program === "Housing Choice Voucher"
          ? "Voucher program"
          : `Property ${String.fromCharCode(65 + (i % 6))} · Unit ${100 + i}`,
      docs: makeDocs(name, ready),
      partners: [
        {
          id: "income-source",
          name: `${i % 2 ? "benefits administrator" : "employer"} ${i + 1}`,
          role: "Income verification",
          contact: `verification${i + 1}@example.com`,
          member: name,
          request: "Confirm income for this application period",
          status: ready
            ? "Verified"
            : stage === "Verification"
              ? "Awaiting response"
              : "Not requested",
          attempts: ready ? 2 : stage === "Verification" ? 1 : 0,
          updated: "Dec 7, 2026",
          due: "Dec 12, 2026",
        },
      ],
      activity: [
        ...(stage === "Complete"
          ? ["Dec 8, 2026 · Signature received; application file completed."]
          : []),
        `Dec 7, 2026 · Application status recorded: ${stage}.`,
        "Nov 2, 2026 · Application packet opened and assigned to property team.",
      ],
      notes: ["Application packet created."],
      messages: [],
    };
  }),
];
const historicalApplications: Application[] = currentApplications.map(
  (a, i) => {
    const year = 2022 + (i % 4);
    return {
      ...a,
      id: `CHA-${year}-${3000 + i}`,
      year,
      opened: `Sep 2, ${year}`,
      closed: `Nov 20, ${year}`,
      due: `Nov 30, ${year}`,
      stage: "Complete",
      docs: makeDocs(a.name, true).map((d) => ({
        ...d,
        name: `${year}-${d.name}`,
      })),
      partners: a.partners.map((p) => ({
        ...p,
        status: "Verified",
        attempts: 2,
        updated: `Oct 15, ${year}`,
        due: `Oct 20, ${year}`,
      })),
      activity: [
        `Nov 20, ${year} · Signed notice received; application completed and filed.`,
        `Nov 10, ${year} · Assigned officer completed review.`,
        `Oct 15, ${year} · Third-party verification completed.`,
        `Sep 20, ${year} · Required documents received and approved.`,
        `Sep 2, ${year} · Application opened and assigned to ${a.owner}.`,
      ],
      notes: [
        `Historical ${year} file retained with document records, verification history and completion log.`,
      ],
      messages: [
        {
          from: "CHA",
          text: `Your ${year} application has been completed. This file is retained in your application history.`,
        },
      ],
    };
  },
);
// Uneven demonstration caseloads; these are not actual CHA occupancy figures.
const propertyCaseloads = [9, 13, 8, 7, 15, 18, 21, 12, 11, 6];
const propertyAssignments = propertyCaseloads.flatMap((count, index) =>
  Array.from({ length: count }, () => properties[index]),
);
const initialApplications = [
  ...currentApplications,
  ...historicalApplications,
].map((a) => {
  const applicantIndex = Number(a.applicantKey.split("-")[1]) - 1;
  // A fixed permutation spreads names and application years across the sites.
  // Both files for an applicant resolve to the same property.
  const property =
    propertyAssignments[(applicantIndex * 37) % propertyAssignments.length];
  return { ...a, propertyId: property.id, property: property.name };
});
const demoStorageKey = "cha-demo-applications-v1";
function loadStoredDemoApplications(): Application[] {
  try {
    const stored = window.localStorage.getItem(demoStorageKey);
    if (!stored) return [];
    const parsed = JSON.parse(stored) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is Application =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Application).id === "string" &&
        typeof (item as Application).name === "string" &&
        Array.isArray((item as Application).docs),
    ).slice(0, 10);
  } catch {
    return [];
  }
}
function saveStoredDemoApplications(applications: Application[]) {
  try {
    const safeApplications = applications.map((application) => ({
      ...application,
      docs: application.docs.map((doc) => ({ ...doc, url: undefined })),
    }));
    window.localStorage.setItem(demoStorageKey, JSON.stringify(safeApplications));
  } catch {
    // Browser storage is optional; the in-memory demo still works without it.
  }
}
const storedDemoApplications =
  typeof window === "undefined" ? [] : loadStoredDemoApplications();
const initialPortalApplications = [
  ...storedDemoApplications,
  ...initialApplications,
];
const phoneLayout = () =>
  typeof window.matchMedia === "function" &&
  window.matchMedia("(max-width: 760px)").matches;
function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const t = (text: string) => translate(text, language);
  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = translate("CHA application dashboard", language);
    try {
      window.localStorage.setItem("cha-language", language);
    } catch { /* Optional preference storage. */ }
  }, [language]);
  const [applications, setApplications] = useState(initialPortalApplications);
  const [portal, setPortal] = useState<"applicant" | "staff">("applicant");
  const [applicantId, setApplicantId] = useState(initialPortalApplications[0].id);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [propertyFilter, setPropertyFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [yearFilter, setYearFilter] = useState("All years");
  const [page, setPage] = useState(1);
  const [compact, setCompact] = useState(phoneLayout);
  const [mapExpanded, setMapExpanded] = useState(() => !phoneLayout());
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(max-width: 760px)");
    const resize = () => {
      setCompact(media.matches);
      setMapExpanded(!media.matches);
      setPage(1);
    };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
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
  const [reminderDraft, setReminderDraft] = useState<ReminderDraft | null>(
    null,
  );
  const [notice, setNotice] = useState("");
  const [intakeOpen, setIntakeOpen] = useState(false);
  const [intakeError, setIntakeError] = useState("");
  const [createdApplicationIds, setCreatedApplicationIds] = useState<string[]>(
    storedDemoApplications.map((application) => application.id),
  );
  useEffect(() => {
    saveStoredDemoApplications(
      applications.filter((application) =>
        createdApplicationIds.includes(application.id),
      ),
    );
  }, [applications, createdApplicationIds]);
  const inputs = useRef<Record<string, HTMLInputElement | null>>({});
  const applicant = applications.find((a) => a.id === applicantId)!;
  const selected = applications.find((a) => a.id === selectedId);
  const matchingApplications = applications.filter(
    (a) =>
      (yearFilter === "All years" || String(a.year) === yearFilter) &&
      (stageFilter === "All statuses" || a.stage === stageFilter) &&
      (ownerFilter === "All teams" || a.owner === ownerFilter) &&
      `${a.name} ${a.id} ${a.property} ${a.officer} ${a.program} ${t(a.officer)} ${t(a.program)}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const filtered = matchingApplications.filter(
    (a) => propertyFilter === "all" || a.propertyId === propertyFilter,
  );
  const propertyCounts = Object.fromEntries(
    properties.map((p) => [
      p.id,
      matchingApplications.filter((a) => a.propertyId === p.id).length,
    ]),
  );
  const selectedProperty = properties.find((p) => p.id === propertyFilter);
  function selectProperty(id: string) {
    setPropertyFilter(id);
    setPage(1);
  }
  const pageSize = compact ? 8 : 20;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const visibleApplications = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  function goToPage(next: number) {
    setPage(next);
    if (compact) document.getElementById("application-directory-results")?.scrollIntoView?.({ block: "start" });
  }
  const previousView = useRef(`${portal}:${selectedId}:${applicantId}`);
  useEffect(() => {
    const view = `${portal}:${selectedId}:${applicantId}`;
    if (compact && previousView.current !== view)
      document.querySelector(".portal-heading")?.scrollIntoView?.({ block: "start" });
    previousView.current = view;
  }, [selectedId, portal, applicantId, compact]);
  const years = [...new Set(applications.map((a) => a.year))].sort(
    (a, b) => b - a,
  );
  function update(
    id: string,
    fn: (a: Application) => Application,
    event: string,
  ) {
    if (applications.find((a) => a.id === id)!.year < 2026) {
      setNotice("Historical files are read-only.");
      return;
    }
    setApplications((items) =>
      items.map((a) =>
        a.id === id
          ? {
              ...fn(a),
              activity: [
                `${new Date().toLocaleString("en-US")} · ${event}`,
                ...a.activity,
              ],
            }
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
  function createApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (createdApplicationIds.length >= 10) {
      setIntakeError("This demo is limited to ten stored profiles.");
      return;
    }
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const recordType = String(data.get("recordType") ?? "Application");
    const program = String(data.get("program") ?? "Public Housing");
    const propertyId = String(data.get("propertyId") ?? properties[0].id);
    const household = Number(data.get("household"));
    const dueValue = String(data.get("due") ?? "");
    if (!name || !email || !dueValue || household < 1) {
      setIntakeError("Complete all required fields before creating the profile.");
      return;
    }
    const property = properties.find((item) => item.id === propertyId) ?? properties[0];
    const sequence = 9001 + createdApplicationIds.length;
    const id = `CHA-2026-${sequence}`;
    const due = new Date(`${dueValue}T12:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const application: Application = {
      year: 2026,
      applicantKey: `demo-${sequence}`,
      opened: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      id,
      name,
      email,
      phone,
      program,
      type: recordType,
      property: program === "Housing Choice Voucher" ? "Voucher program" : property.name,
      propertyId: property.id,
      household,
      due,
      owner: program === "Housing Choice Voucher" ? "Morgan · Voucher team" : "Alicia · Property team A",
      officer: program === "Housing Choice Voucher" ? "Taylor · Voucher officer" : "Jordan · Leasing officer",
      stage: "Documents",
      docs: makeDocs(name).map((doc) => ({
        ...doc,
        status: "Needed",
        name: undefined,
      })),
      partners: [],
      activity: [`${new Date().toLocaleString("en-US")} · Profile created by CHA staff.`],
      notes: ["Demo intake profile created."],
      messages: [],
    };
    setApplications((items) => [application, ...items]);
    setCreatedApplicationIds((items) => [...items, id]);
    setApplicantId(id);
    setSelectedId(id);
    setDetailTab("Overview");
    setYearFilter("2026");
    setPage(1);
    setIntakeOpen(false);
    setIntakeError("");
    setNotice(`${name} added to the application directory.`);
    event.currentTarget.reset();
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
                  <b>Staff request:</b> <span translate="no">{d.feedback}</span>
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
                    disabled={a.year < 2026}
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
                    disabled={a.year < 2026}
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
                  <button
                    disabled={a.year < 2026}
                    onClick={() => inputs.current[d.id]?.click()}
                  >
                    <UploadCloud size={15} />
                    {d.name ? "Replace" : "Upload"}
                  </button>
                  {d.name && d.status !== "Approved" && (
                    <button
                      disabled={a.year < 2026}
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
  function reminderTopics(staff: boolean) {
    return staff
      ? ["Missing documents", "Upcoming deadline", "Signature appointment"]
      : ["Status update", "Review my documents", "Appointment follow-up"];
  }
  function reminderText(a: Application, topic: string) {
    const needed = a.docs
      .filter((d) => d.status === "Needed" || d.status === "Needs correction")
      .map((d) => d.title);
    switch (topic) {
      case "Missing documents":
        return needed.length
          ? `Hello ${a.name.split(" ")[0]}, please review the outstanding items in your checklist: ${needed.join(", ")}. Let us know if you need help.`
          : `Hello ${a.name.split(" ")[0]}, please check your application for any updates from your property team.`;
      case "Upcoming deadline":
        return `Hello ${a.name.split(" ")[0]}, this is a reminder that your application deadline is ${a.due}. Please check your outstanding items and contact us if you need assistance.`;
      case "Signature appointment":
        return `Hello ${a.name.split(" ")[0]}, please contact your property team to confirm arrangements for any required signatures.`;
      case "Review my documents":
        return `Hello, could you review the documents submitted for ${a.id} and let me know if anything else is needed?`;
      case "Appointment follow-up":
        return `Hello, could you confirm the next appointment or signature arrangements for ${a.id}?`;
      default:
        return `Hello, could you provide an update on application ${a.id}? Thank you.`;
    }
  }
  function startReminder(a: Application, staff: boolean) {
    if (a.year < 2026) return;
    const topic = reminderTopics(staff)[0];
    setReminderDraft({
      applicationId: a.id,
      from: staff ? "CHA" : "Applicant",
      recipient: staff ? a.name : a.owner,
      topic,
      text: reminderText(a, topic),
    });
  }
  function reminders(a: Application, staff: boolean) {
    const role = staff ? "CHA" : "Applicant";
    const items = a.reminders ?? [];
    const incoming = items.filter((r) => r.from !== role && !r.acknowledgedAt);
    const latestSent = items.find((r) => r.from === role);
    const draft =
      reminderDraft?.applicationId === a.id && reminderDraft.from === role
        ? reminderDraft
        : null;
    const duplicate =
      draft &&
      items.some(
        (r) =>
          !r.acknowledgedAt &&
          r.from === role &&
          r.recipient === draft.recipient &&
          r.text === draft.text.trim(),
      );
    return (
      <section
        className="panel reminders-panel"
        aria-label="Application reminders"
      >
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Quick follow-up</span>
            <h3>
              <Bell size={18} /> Reminders{" "}
              {incoming.length > 0 && (
                <span className="reminder-count">
                  {incoming.length} awaiting your response
                </span>
              )}
            </h3>
          </div>
          <button
            className="primary-button"
            disabled={a.year < 2026}
            onClick={() => startReminder(a, staff)}
          >
            <Bell size={16} /> Send reminder
          </button>
        </div>
        <p className="helper">
          Send an in-app reminder to{" "}
          {staff ? "the applicant" : "your property team or assigned officer"}.
          Acknowledgements appear here.
        </p>
        {latestSent && (
          <div className="reminder-sent-confirmation" role="status" aria-live="polite" aria-atomic="true">
            <CheckCircle2 size={28} aria-hidden="true" />
            <div>
              <strong>Reminder sent</strong>
              <span>To {latestSent.recipient} · {latestSent.topic}</span>
              <small>{formatDateTime(latestSent.sentAt, language)}</small>
            </div>
          </div>
        )}
        {draft && (
          <form
            className="reminder-composer"
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.text.trim() || duplicate || a.year < 2026) return;
              const sentAt = new Date().toISOString();
              const reminder: Reminder = {
                id: crypto.randomUUID(),
                from: role,
                sender: staff ? "CHA staff" : a.name,
                recipient: draft.recipient,
                topic: draft.topic,
                text: draft.text.trim(),
                custom: draft.custom,
                sentAt,
              };
              update(
                a.id,
                (item) => ({
                  ...item,
                  reminders: [reminder, ...(item.reminders ?? [])],
                }),
                `In-app reminder sent to ${draft.recipient}: ${draft.topic}.`,
              );
              setReminderDraft(null);
            }}
          >
            <div className="reminder-fields">
              <label>
                To
                {staff ? (
                  <strong>{a.name}</strong>
                ) : (
                  <select
                    aria-label="Reminder recipient"
                    value={draft.recipient}
                    onChange={(e) =>
                      setReminderDraft({ ...draft, recipient: e.target.value })
                    }
                  >
                    {[...new Set([a.owner, a.officer])].map((person) => (
                      <option key={person}>{person}</option>
                    ))}
                  </select>
                )}
              </label>
              <label>
                Reason
                <select
                  aria-label="Reminder reason"
                  value={draft.topic}
                  onChange={(e) =>
                    setReminderDraft({
                      ...draft,
                      topic: e.target.value,
                      text: reminderText(a, e.target.value),
                      custom: false,
                    })
                  }
                >
                  {reminderTopics(staff).map((topic) => (
                    <option key={topic}>{topic}</option>
                  ))}
                </select>
              </label>
            </div>
            <label htmlFor="reminder-text">Reminder message</label>
            <textarea
              id="reminder-text"
              autoFocus
              maxLength={500}
              rows={3}
              value={draft.custom ? draft.text : t(draft.text)}
              onChange={(e) =>
                setReminderDraft({ ...draft, text: e.target.value, custom: true })
              }
              required
            />
            <small>
              {(draft.custom ? draft.text : t(draft.text)).length}/500 characters · {a.id}
            </small>
            {duplicate && (
              <p className="helper">
                This reminder is already awaiting acknowledgement.
              </p>
            )}
            <div className="reminder-actions">
              <button
                className="primary-button"
                disabled={!draft.text.trim() || !!duplicate}
              >
                <Send size={15} /> Send now
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={() => setReminderDraft(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        {incoming.map((r) => (
          <article className="incoming-reminder" key={r.id}>
            <div>
              <strong>{r.topic}</strong>
              <small>
                From {r.sender} · To {r.recipient} ·{" "}
                {formatDateTime(r.sentAt, language)}
              </small>
              <p translate={r.custom ? "no" : undefined}>{r.text}</p>
            </div>
            <button
              className="secondary-button"
              disabled={a.year < 2026}
              onClick={() =>
                update(
                  a.id,
                  (item) => ({
                    ...item,
                    reminders: (item.reminders ?? []).map((reminder) =>
                      reminder.id === r.id
                        ? {
                            ...reminder,
                            acknowledgedAt: new Date().toISOString(),
                          }
                        : reminder,
                    ),
                  }),
                  `Reminder acknowledged: ${r.topic}.`,
                )
              }
            >
              <CheckCircle2 size={16} /> Acknowledge
            </button>
          </article>
        ))}
        {items.length > 0 ? (
          <details className="reminder-history">
            <summary>Reminder history ({items.length})</summary>
            {items.map((r) => (
              <article key={r.id}>
                <div>
                  <strong>{r.topic}</strong>
                  <span className="status-badge">
                    {r.acknowledgedAt
                      ? "Acknowledged"
                      : "Awaiting acknowledgement"}
                  </span>
                </div>
                <small>
                  {r.sender} → {r.recipient} ·{" "}
                  {formatDateTime(r.sentAt, language)}
                </small>
                <p translate={r.custom ? "no" : undefined}>{r.text}</p>
                {r.acknowledgedAt && (
                  <small>
                    Acknowledged {formatDateTime(r.acknowledgedAt, language)}
                  </small>
                )}
              </article>
            ))}
          </details>
        ) : (
          !draft && <p className="helper">No reminders yet.</p>
        )}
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
                <p translate={m.original ? "no" : undefined}>{m.text}</p>
              </article>
            ))
          ) : (
            <p className="helper">No messages yet.</p>
          )}
        </div>
        <p className="helper">Messages you write and uploaded files remain in their original language.</p>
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
                  { from: staff ? "CHA" : "Applicant", text: message.trim(), original: true },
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
            disabled={a.year < 2026}
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            required
          />
          <button
            className="primary-button"
            disabled={a.year < 2026 || !message.trim()}
          >
            <Send size={16} /> Send message
          </button>
        </form>
      </section>
    );
  }
  function propertyCard(a: Application) {
    const property = properties.find((p) => p.id === a.propertyId)!;
    return (
      <section className="panel linked-property">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Linked property</span>
            <h3>{property.name}</h3>
            <p className="helper">{property.address}</p>
          </div>
          <a href={property.source} target="_blank" rel="noreferrer">
            CHA property details ↗
          </a>
        </div>
        <div className="property-visuals">
          <PropertyPhoto key={property.id} property={property} />
          <PropertyMap selectedId={property.id} single onSelect={() => {}} />
        </div>
        <p className="helper">Location shown at the building address.</p>
        {portal === "staff" && (
          <button
            className="secondary-button"
            onClick={() => {
              setSelectedId(null);
              selectProperty(property.id);
              setYearFilter("All years");
              setStageFilter("All statuses");
              setOwnerFilter("All teams");
              setQuery("");
            }}
          >
            View all applications at this property
          </button>
        )}
      </section>
    );
  }
  return (
    <LanguageContext.Provider value={language}>{localize(
    <main className="app-shell">
      <div className="dashboard">
        <header className="topbar">
          <div>
            <h1 translate="no">CAMBRIDGE HOUSING AUTHORITY</h1>
            <p className="helper">Application & recertification dashboard</p>
          </div>
          <label className="language-selector">
            <span>Language</span>
            <select aria-label="Choose language" value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}>
              {languages.map((item) => <option key={item.code} value={item.code} lang={item.code} translate="no">{item.label}</option>)}
            </select>
          </label>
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
        {(portal === "applicant"
          ? applicant.year < 2026
          : selected && selected.year < 2026) && (
          <p className="archive-banner">
            Historical file · Read-only. Documents, messages and dated logs are
            retained for reference.
          </p>
        )}
        {portal === "applicant" ? (
          <>
            <div className="portal-heading">
              <h2>My applications</h2>
              <label>
                Applicant
                <select
                  id="preview-applicant"
                  value={
                    applications.find(
                      (a) =>
                        a.applicantKey === applicant.applicantKey &&
                        a.year === 2026,
                    )!.id
                  }
                  onChange={(e) => {
                    setApplicantId(e.target.value);
                    setMessage("");
                  }}
                >
                  {applications
                    .filter((a) => a.year === 2026)
                    .map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                </select>
              </label>
            </div>
            <section className="panel history-selector">
              <label className="field-label">
                Application history
                <select
                  aria-label="Select your application year"
                  value={applicantId}
                  onChange={(e) => {
                    setApplicantId(e.target.value);
                    setMessage("");
                  }}
                >
                  {applications
                    .filter((a) => a.applicantKey === applicant.applicantKey)
                    .sort((a, b) => b.year - a.year)
                    .map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.year} · {a.type} · {a.stage} · {a.id}
                      </option>
                    ))}
                </select>
              </label>
              <p className="helper">
                Each year opens its own application, document records and
                messages.
              </p>
            </section>
            <section className="hero simple-hero">
              <div className="hero-main">
                <span className="status-pill">
                  {applicant.id} · {applicant.type} · {applicant.year}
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
            {reminders(applicant, false)}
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
            {propertyCard(applicant)}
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
            {applicant.year < 2026 && (
              <section className="panel">
                <h3>Application history log · {applicant.year}</h3>
                {applicant.activity.map((event, i) => (
                  <p className="staff-note" key={i}>
                    {event}
                  </p>
                ))}
              </section>
            )}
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
                      <p className="helper">
                        {t(`${applications.filter((a) => a.year === 2026).length} applicants · ${applications.length} application files · 2022–2026. Filter by application year to retrieve current or historical records.`)}
                      </p>
                    </div>
                    <div className="directory-heading-actions">
                      <b>{filtered.length} results</b>
                      <button
                        className="primary-button"
                        disabled={createdApplicationIds.length >= 10}
                        onClick={() => {
                          setIntakeError("");
                          setIntakeOpen(true);
                        }}
                      >
                        <Plus size={16} /> Add person
                      </button>
                      <small>{t(`${createdApplicationIds.length} of 10 stored demo profiles`)}</small>
                    </div>
                  </div>
                  <div className="directory-toolbar">
                    <label className="search-box">
                      <Search size={18} />
                      <input
                        aria-label="Search applications"
                        value={query}
                        onChange={(e) => {
                          setQuery(e.target.value);
                          setPage(1);
                        }}
                        placeholder="Search applicant, file ID, property or officer"
                      />
                    </label>
                    <select
                      aria-label="Filter property"
                      value={propertyFilter}
                      onChange={(e) => selectProperty(e.target.value)}
                    >
                      <option value="all">All properties</option>
                      {properties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter application year"
                      value={yearFilter}
                      onChange={(e) => {
                        setYearFilter(e.target.value);
                        setPage(1);
                      }}
                    >
                      <option>All years</option>
                      {years.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter application status"
                      value={stageFilter}
                      onChange={(e) => {
                        setStageFilter(e.target.value);
                        setPage(1);
                      }}
                    >
                      <option>All statuses</option>
                      {stages.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter assigned team"
                      value={ownerFilter}
                      onChange={(e) => {
                        setOwnerFilter(e.target.value);
                        setPage(1);
                      }}
                    >
                      <option>All teams</option>
                      {[...new Set(applications.map((a) => a.owner))].map(
                        (owner) => (
                          <option key={owner}>{owner}</option>
                        ),
                      )}
                    </select>
                  </div>
                  <details className="property-map-disclosure" open={mapExpanded}
                    onToggle={(e) => setMapExpanded(e.currentTarget.open)}>
                    <summary>Cambridge property map</summary>
                  <section
                    className="property-explorer"
                    aria-label="Explore applications by property"
                  >
                    <div className="panel-heading">
                      <div>
                        <h3>Cambridge property map</h3>
                        <p className="helper mobile-map-help">
                          Tap a pin or property card to see its details and linked applications.
                        </p>
                        <p className="helper desktop-map-help">
                          Zoom into a group to see individual address pins.
                          Hover over a pin for property details; click it to
                          filter the applications below. Group numbers count
                          properties; hover details show applications matching
                          your filters.
                        </p>
                      </div>
                      <button
                        className="secondary-button"
                        onClick={() => selectProperty("all")}
                      >
                        All properties
                      </button>
                    </div>
                    <div className="map-layout">
                      <PropertyMap
                        selectedId={propertyFilter}
                        counts={propertyCounts}
                        onSelect={selectProperty}
                      />
                      <div
                        className="property-list"
                        aria-label="CHA properties"
                      >
                        {properties.map((p) => (
                          <button
                            key={p.id}
                            aria-pressed={propertyFilter === p.id}
                            onClick={() => selectProperty(p.id)}
                          >
                            <PropertyPhoto key={p.id} property={p} compact />
                            <strong>{p.name}</strong>
                            <span>{p.address}</span>
                            <small>
                              {propertyCounts[p.id]} matching application(s)
                            </small>
                          </button>
                        ))}
                      </div>
                    </div>
                    {selectedProperty && (
                      <div className="selected-property">
                        <strong>{selectedProperty.name}</strong>
                        <span>{selectedProperty.address}</span>
                        <div className="mobile-property-details">
                          <PropertyPhoto key={selectedProperty.id} property={selectedProperty} compact />
                          <p>{selectedProperty.locationNote}</p>
                          <small>{propertyCounts[selectedProperty.id]} matching application(s)</small>
                        </div>
                        <a
                          href={selectedProperty.source}
                          target="_blank"
                          rel="noreferrer"
                        >
                          CHA property details ↗
                        </a>
                      </div>
                    )}
                    <p className="helper">
                      Property information from{" "}
                      <a
                        href="https://cambridge-housing.org/applicants/housing-directory/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        CHA’s official housing directory
                      </a>{" "}
                      (retrieved Dec 9, 2026). Pin locations use the{" "}
                      <a
                        href="https://www.cambridgema.gov/gis/gisdatadictionary/address/address_addresspoints"
                        target="_blank"
                        rel="noreferrer"
                      >
                        City of Cambridge address-point dataset
                      </a>
                      . Building address details are shown on hover.
                    </p>
                  </section>
                  </details>
                  <div className="table-wrap" id="application-directory-results">
                    <table className="application-table" role="table" aria-label="Application directory">
                      <thead role="rowgroup">
                        <tr role="row">
                          {[
                            "Applicant / file",
                            "Year",
                            "Property",
                            "Program",
                            "Status",
                            "Assigned team",
                            "Due",
                            "Third parties",
                            "",
                          ].map((t, i) => (
                            <th key={i} scope="col" role="columnheader">{t}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody role="rowgroup">
                        {visibleApplications.map((a) => (
                          <tr key={a.id} role="row">
                            <td role="cell">
                              <strong>{a.name}</strong>
                              <small>{a.id}</small>
                              {(a.reminders ?? []).some(
                                (r) =>
                                  r.from === "Applicant" && !r.acknowledgedAt,
                              ) && (
                                <span className="reminder-count">
                                  <Bell size={12} /> Reminder received
                                </span>
                              )}
                            </td>
                            <td role="cell"><span className="mobile-field-label" aria-hidden="true">Year</span>{a.year}</td>
                            <td role="cell"><span className="mobile-field-label" aria-hidden="true">Property</span>
                              <button
                                className="property-link"
                                onClick={() => selectProperty(a.propertyId)}
                              >
                                {a.property}
                              </button>
                            </td>
                            <td role="cell"><span className="mobile-field-label" aria-hidden="true">Program</span>
                              {a.program}
                              <small>{a.type}</small>
                            </td>
                            <td role="cell"><span className="mobile-field-label" aria-hidden="true">Status</span>
                              <span className="status-badge">{a.stage}</span>
                            </td>
                            <td role="cell"><span className="mobile-field-label" aria-hidden="true">Assigned team</span>
                              {a.owner}
                              <small>{a.officer}</small>
                            </td>
                            <td role="cell"><span className="mobile-field-label" aria-hidden="true">Due</span>{a.due}</td>
                            <td role="cell"><span className="mobile-field-label" aria-hidden="true">Third parties</span>
                              {
                                a.partners.filter(
                                  (p) => p.status !== "Verified",
                                ).length
                              }{" "}
                              open / {a.partners.length} linked
                            </td>
                            <td role="cell">
                              <div className="application-row-actions">
                                <button
                                  className="primary-button"
                                  onClick={() => openCase(a.id)}
                                  aria-label={`Open file for ${a.name}`}
                                >
                                  <FolderOpen size={15} /> Open file
                                </button>
                                <button
                                  className={`secondary-button row-reminder-button ${(a.reminders ?? []).some((r) => r.from === "CHA") ? "reminder-sent" : ""}`}
                                  aria-label={`Send reminder to ${a.name} for ${a.id}`}
                                  disabled={a.year < 2026}
                                  title={
                                    a.year < 2026
                                      ? "Historical files are read-only"
                                      : (a.reminders ?? []).some(
                                            (r) => r.from === "CHA",
                                          )
                                        ? "Reminder sent. Send another reminder"
                                        : "Send an application reminder"
                                  }
                                  onClick={() => {
                                    openCase(a.id);
                                    startReminder(a, true);
                                  }}
                                >
                                  {(a.reminders ?? []).some(
                                    (r) => r.from === "CHA",
                                  ) ? (
                                    <>
                                      <CheckCircle2 size={13} /> Reminder sent
                                    </>
                                  ) : (
                                    <>
                                      <Bell size={13} /> Send reminder
                                    </>
                                  )}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="pagination">
                    <span>
                      {filtered.length
                        ? `${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, filtered.length)}`
                        : "0"}{" "}
                      of {filtered.length} applications · Page {currentPage} of{" "}
                      {pages}
                    </span>
                    <div>
                      <button
                        className="secondary-button"
                        disabled={currentPage === 1}
                        onClick={() => goToPage(currentPage - 1)}
                      >
                        Previous
                      </button>
                      <button
                        className="secondary-button"
                        disabled={currentPage === pages}
                        onClick={() => goToPage(currentPage + 1)}
                      >
                        Next
                      </button>
                    </div>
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
                      {selected.id} · {selected.type} · {selected.year}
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
                      disabled={selected.year < 2026}
                      value={selected.stage}
                      onChange={(e) =>
                        update(
                          selected.id,
                          (a) => ({
                            ...a,
                            stage: e.target.value as Stage,
                            closed:
                              e.target.value === "Complete"
                                ? new Date().toLocaleDateString("en-US")
                                : undefined,
                          }),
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
                {reminders(selected, true)}
                <nav
                  className="file-tabs"
                  aria-label="Application file sections"
                >
                  {[
                    "Overview",
                    "Documents",
                    "Third parties",
                    "Notes & activity",
                    "Application history",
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
                {detailTab === "Application history" && (
                  <section className="panel">
                    <div className="panel-heading">
                      <div>
                        <span className="eyebrow">
                          All applications for this applicant
                        </span>
                        <h3>{selected.name} · File history</h3>
                      </div>
                    </div>
                    {applications
                      .filter((a) => a.applicantKey === selected.applicantKey)
                      .sort((a, b) => b.year - a.year)
                      .map((a) => (
                        <article className="history-row" key={a.id}>
                          <div>
                            <strong>
                              {a.year} · {a.type}
                            </strong>
                            <p>
                              {a.id} · {a.program}
                            </p>
                            <small>
                              Opened {a.opened}
                              {a.closed ? ` · ${t("Completed")} ${t(a.closed)}` : ""}
                            </small>
                          </div>
                          <span className="status-badge">{a.stage}</span>
                          <button
                            className="primary-button"
                            onClick={() => openCase(a.id)}
                          >
                            {`Open ${a.year} file`}
                          </button>
                        </article>
                      ))}
                  </section>
                )}
                {detailTab === "Overview" && (
                  <>
                    {timeline(selected)}
                    {propertyCard(selected)}
                    <section className="content-grid">
                      <section className="panel">
                        <div className="panel-heading">
                          <h3>Application details</h3>
                          <Users size={20} />
                        </div>
                        <dl className="facts">
                          <div>
                            <dt>Application year</dt>
                            <dd>{selected.year}</dd>
                          </div>
                          <div>
                            <dt>Opened</dt>
                            <dd>{selected.opened}</dd>
                          </div>
                          {selected.closed && (
                            <div>
                              <dt>Completed</dt>
                              <dd>{selected.closed}</dd>
                            </div>
                          )}
                          <div>
                            <dt>Household</dt>
                            <dd>{selected.household} members</dd>
                          </div>
                          {selected.email && (
                            <div>
                              <dt>Email</dt>
                              <dd translate="no">{selected.email}</dd>
                            </div>
                          )}
                          {selected.phone && (
                            <div>
                              <dt>Phone</dt>
                              <dd translate="no">{selected.phone}</dd>
                            </div>
                          )}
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
                            disabled={selected.year < 2026}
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
                      response for each partner.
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
                                disabled={selected.year < 2026}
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
                              disabled={
                                selected.year < 2026 || p.status === "Verified"
                              }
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
                            (a) => ({ ...a, notes: [note.trim(), ...a.notes], userNotes: [...(a.userNotes ?? []), note.trim()] }),
                            "Internal staff note added.",
                          );
                          setNote("");
                        }}
                      >
                        <label htmlFor="staff-note">Add a note</label>
                        <textarea
                          disabled={selected.year < 2026}
                          id="staff-note"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          rows={3}
                          required
                        />
                        <button
                          className="primary-button"
                          disabled={selected.year < 2026 || !note.trim()}
                        >
                          Save note
                        </button>
                      </form>
                      {selected.notes.map((n, i) => (
                        <p className="staff-note" key={i} translate={selected.userNotes?.includes(n) ? "no" : undefined}>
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
          Cambridge Housing Authority · Applicant and staff workspace
        </footer>
      </div>
      {intakeOpen && (
        <div className="file-overlay intake-overlay">
          <form
            className="intake-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="intake-title"
            onSubmit={createApplication}
          >
            <header>
              <div>
                <span className="eyebrow">Staff intake demo</span>
                <h2 id="intake-title">Add an applicant or resident</h2>
                <p className="helper">Create and store up to ten profiles on this device.</p>
              </div>
              <button
                className="icon-button"
                type="button"
                aria-label="Close intake form"
                onClick={() => setIntakeOpen(false)}
              >
                <X size={20} />
              </button>
            </header>
            <div className="intake-fields">
              <label>
                Record type
                <select name="recordType" defaultValue="Application" required>
                  <option value="Application">New applicant</option>
                  <option value="Recertification">Current resident</option>
                </select>
              </label>
              <label>
                Full name
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Phone
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label>
                Household size
                <input name="household" type="number" min="1" max="12" defaultValue="1" required />
              </label>
              <label>
                Program
                <select name="program" defaultValue="Public Housing" required>
                  <option>Public Housing</option>
                  <option>Housing Choice Voucher</option>
                </select>
              </label>
              <label>
                Property
                <select name="propertyId" defaultValue={properties[0].id} required>
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>{property.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Due date
                <input name="due" type="date" defaultValue="2027-01-15" required />
              </label>
            </div>
            {intakeError && <p className="intake-error" role="alert">{intakeError}</p>}
            <footer>
              <span>{t(`${createdApplicationIds.length} of 10 stored demo profiles created`)}</span>
              <div>
                <button type="button" className="secondary-button" onClick={() => setIntakeOpen(false)}>Cancel</button>
                <button className="primary-button" type="submit"><Plus size={16} /> Create profile</button>
              </div>
            </footer>
          </form>
        </div>
      )}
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
                <span className="eyebrow">Document record</span>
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
                <p>No file is attached to this document record.</p>
              </div>
            )}
          </section>
        </div>
      )}
    </main>, language)}</LanguageContext.Provider>
  );
}
export default App;
