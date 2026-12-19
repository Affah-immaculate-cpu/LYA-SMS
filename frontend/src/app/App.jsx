import React, { useMemo, useState } from "react";
import {
    Navigate,
    NavLink,
    Route,
    Routes,
    useLocation,
    useNavigate,
} from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    CalendarDays,
    ClipboardCheck,
    BarChart3,
    Settings,
    ChevronDown,
    ChevronRight,
    Bell,
    Search,
    Menu,
    X,
    Plus,
    Download,
    Upload,
    SlidersHorizontal,
    MoreHorizontal,
    Check,
    Clock3,
    AlertCircle,
    UserRound,
    BookOpen,
    School,
    Megaphone,
    ShieldCheck,
    FileText,
    DatabaseBackup,
    Eye,
    Pencil,
    Trash2,
    Filter,
    Printer,
    Mail,
    ArrowUpRight,
    ArrowDownRight,
    CircleCheck,
    UserPlus,
    BriefcaseBusiness,
} from "lucide-react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import LoginPage from "../features/auth/LoginPage";

const nav = [
    {
        title: "Dashboard",
        icon: LayoutDashboard,
        items: [{ label: "Overview", path: "/dashboard" }],
    },
    {
        title: "Student and Teachers",
        icon: Users,
        items: [
            { label: "Students", path: "/students" },
            { label: "Teachers", path: "/teachers" },
        ],
    },
    {
        title: "Academic Structure",
        icon: GraduationCap,
        items: [
            { label: "Classes & Subjects", path: "/classes-subjects" },
            { label: "Curriculum & Setup", path: "/curriculum" },
        ],
    },
    {
        title: "School Operations",
        icon: CalendarDays,
        items: [
            { label: "Teaching Timetable", path: "/teaching-timetable" },
            { label: "Examination Timetable", path: "/examination-timetable" },
            { label: "Attendance", path: "/attendance" },
            { label: "Announcements", path: "/announcements" },
        ],
    },
    {
        title: "Assessment & Results",
        icon: ClipboardCheck,
        items: [
            { label: "Examinations & Results", path: "/examinations-results" },
            { label: "Online Assessments", path: "/online-assessments" },
            { label: "Digital Gradebook", path: "/gradebook" },
            { label: "Pupil Portfolios", path: "/pupil-portfolios" },
            { label: "Mastery & Progress", path: "/mastery-progress" },
        ],
    },
    {
        title: "Reports & Analytics",
        icon: BarChart3,
        items: [
            { label: "School Reports", path: "/school-reports" },
            { label: "Academic Reports", path: "/academic-reports" },
            { label: "Attendance Reports", path: "/attendance-reports" },
            { label: "Teacher Reports", path: "/teacher-reports" },
        ],
    },
    {
        title: "Settings & Security",
        icon: Settings,
        items: [
            { label: "School Profile", path: "/school-profile" },
            { label: "Academic Settings", path: "/academic-settings" },
            { label: "User Accounts", path: "/user-accounts" },
            { label: "Permissions", path: "/permissions" },
            { label: "Security", path: "/security" },
            { label: "Audit Logs", path: "/audit-logs" },
            { label: "Backups", path: "/backups" },
        ],
    },
];

const classNames = [
    "KG 1",
    "KG 2",
    "Primary 1",
    "Primary 2",
    "Primary 3",
    "Primary 4",
    "Primary 5",
    "Primary 6",
    "JHS 1",
    "JHS 2",
    "JHS 3",
];

const students = [
    {
        id: "AM/26/001",
        name: "Ama Mensah",
        cls: "JHS 1",
        age: 14,
        gender: "Female",
        status: "Active",
        attendance: "96%",
    },
    {
        id: "KB/26/002",
        name: "Kwame Boateng",
        cls: "Primary 5",
        age: 11,
        gender: "Male",
        status: "Active",
        attendance: "92%",
    },
    {
        id: "NA/26/003",
        name: "Naa Adjeley",
        cls: "Primary 3",
        age: 8,
        gender: "Female",
        status: "Active",
        attendance: "98%",
    },
    {
        id: "YO/26/004",
        name: "Yaw Owusu",
        cls: "JHS 1",
        age: 13,
        gender: "Male",
        status: "Active",
        attendance: "89%",
    },
    {
        id: "EQ/26/005",
        name: "Esi Quaye",
        cls: "KG 2",
        age: 5,
        gender: "Female",
        status: "Inactive",
        attendance: "94%",
    },
];

const teacherNames = [
    "Mrs. Akosua Frimpong", "Mr. Daniel Kofi", "Ms. Linda Addo", "Mr. Samuel Tetteh",
    "Mrs. Grace Mensah", "Mr. Isaac Asante", "Ms. Comfort Owusu", "Mr. Ernest Boateng",
    "Mrs. Janet Adjei", "Mr. Kelvin Amoah", "Ms. Evelyn Nartey", "Mr. Peter Quaye",
    "Mrs. Beatrice Agyeman", "Mr. Joshua Lartey", "Ms. Rita Tawiah", "Mr. Emmanuel Ofori",
    "Mrs. Miriam Essel", "Mr. Francis Yankson", "Ms. Dora Nyarko", "Mr. Michael Sarpong",
    "Mrs. Vida Appiah", "Mr. Bernard Seddoh", "Ms. Abigail Kumi", "Mr. Henry Annan",
    "Mrs. Stella Boadu",
];

const departments = ["Mathematics", "English", "Science", "ICT", "Social Studies", "RME", "Creative Arts", "Physical Education"];

const teachers = teacherNames.map((name, index) => ({
    id: `STF-${String(30 + index).padStart(3, "0")}`,
    name,
    dept: departments[index % departments.length],
    cls: classNames[index % classNames.length],
    status: index === 3 || index === 14 ? "On leave" : "Active",
    invited: "Accepted",
}));

function Status({ value }) {
    const key = String(value).toLowerCase().replace(/ /g, "-");
    return <span className={`status status-${key}`}>{value}</span>;
}

function Sidebar({ open, onClose }) {
    const location = useLocation();
    const [expanded, setExpanded] = useState(() => {
        const activeGroup = nav.find((group) =>
            group.items.some((item) => item.path === location.pathname),
        );
        return [activeGroup?.title || "Dashboard"];
    });
    return (
        <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
            <div className="sidebar-brand">
                <div className="brand-copy">
                    <strong>LYA</strong>
                    <small>Learn · Play · Impact</small>
                </div>
                <button
                    className="icon-btn sidebar-close"
                    onClick={onClose}
                    aria-label="Close menu"
                >
                    <X size={18} />
                </button>
            </div>
            <nav className="nav-list" aria-label="Primary navigation">
                {nav.map((group) => {
                    const Icon = group.icon;
                    const isExpanded = expanded.includes(group.title);
                    const hasActive = group.items.some(
                        (i) => i.path === location.pathname,
                    );
                    return (
                        <div className="nav-group" key={group.title}>
                            <button
                                className={`nav-section ${hasActive ? "nav-section-active" : ""}`}
                                onClick={() =>
                                    setExpanded((v) =>
                                        v.includes(group.title)
                                            ? v.filter((t) => t !== group.title)
                                            : [...v, group.title],
                                    )
                                }
                            >
                                <Icon size={18} />
                                <span>{group.title}</span>
                                {isExpanded ? (
                                    <ChevronDown size={15} />
                                ) : (
                                    <ChevronRight size={15} />
                                )}
                            </button>
                            {isExpanded && (
                                <div className="nav-items">
                                    {group.items.map((item) => (
                                        <NavLink
                                            key={item.path}
                                            to={item.path}
                                            className={({ isActive }) =>
                                                `nav-item ${isActive ? "active" : ""}`
                                            }
                                            onClick={onClose}
                                        >
                                            <span className="nav-dot" />
                                            {item.label}
                                        </NavLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>
            <div className="sidebar-footer">
                <span className="avatar">AM</span>
                <div>
                    <strong>Admin Manager</strong>
                    <small>System administrator</small>
                </div>
            </div>
        </aside>
    );
}

function Header({ onMenu, title, action, onAction }) {
    const [notifications, setNotifications] = useState(false);
    const [profile, setProfile] = useState(false);
    return (
        <header className="topbar">
            <div className="header-left">
                <button
                    className="icon-btn menu-btn"
                    onClick={onMenu}
                    aria-label="Open menu"
                >
                    <Menu size={20} />
                </button>
                <div>
                    <div className="breadcrumbs">LYA / Administration</div>
                    <h1>{title}</h1>
                </div>
            </div>
            <div className="header-actions">
                <div className="header-search">
                    <Search size={17} />
                    <input aria-label="Global search" placeholder="Search records" />
                </div>
                {action && (
                    <button className="btn btn-primary" onClick={onAction}>
                        <Plus size={16} />
                        {action}
                    </button>
                )}
                <div className="dropdown-wrap">
                    <button
                        className="icon-btn notification-btn"
                        onClick={() => setNotifications((v) => !v)}
                        aria-label="Notifications"
                    >
                        <Bell size={19} />
                        <span />
                    </button>
                    {notifications && (
                        <div className="dropdown notification-menu">
                            <strong>Notifications</strong>
                            <p>
                                <CircleCheck size={16} /> Attendance report is ready
                            </p>
                            <p>
                                <AlertCircle size={16} /> 3 fee follow-ups are pending
                            </p>
                        </div>
                    )}
                </div>
                <div className="dropdown-wrap">
                    <button className="profile-btn" onClick={() => setProfile((v) => !v)}>
                        <span className="avatar avatar-small">AM</span>
                        <ChevronDown size={14} />
                    </button>
                    {profile && (
                        <div className="dropdown profile-menu">
                            <button>View profile</button>
                            <button>Account settings</button>
                            <button>Sign out</button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

function Modal({ open, title, onClose, children, footer }) {
    if (!open) return null;
    return (
        <div className="modal-backdrop" onMouseDown={onClose}>
            <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
                <div className="modal-head">
                    <h2>{title}</h2>
                    <button className="icon-btn" onClick={onClose}>
                        <X size={18} />
                    </button>
                </div>
                <div className="modal-body">{children}</div>
                {footer && <div className="modal-footer">{footer}</div>}
            </div>
        </div>
    );
}

function FormModal({ open, onClose, title, fields, onSubmit }) {
    const [values, setValues] = useState({});
    const [error, setError] = useState("");
    return (
        <Modal
            open={open}
            title={title}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-secondary" onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            const missing = fields.filter(
                                (f) => f.required && !values[f.name],
                            );
                            if (missing.length)
                                setError("Please complete all required fields.");
                            else {
                                onSubmit(values);
                                setValues({});
                                setError("");
                            }
                        }}
                    >
                        {title.startsWith("Create") ||
                            title.startsWith("Add") ||
                            title.startsWith("Admit") ||
                            title.startsWith("Register")
                            ? "Save record"
                            : "Save changes"}
                    </button>
                </>
            }
        >
            {error && (
                <div className="form-error">
                    <AlertCircle size={16} />
                    {error}
                </div>
            )}
            <div className="form-grid">
                {fields.map((field) => (
                    <label
                        key={field.name}
                        className={field.full ? "field field-full" : "field"}
                    >
                        {field.label}
                        {field.type === "select" ? (
                            <select
                                value={values[field.name] || ""}
                                onChange={(e) =>
                                    setValues({ ...values, [field.name]: e.target.value })
                                }
                            >
                                <option value="">Select {field.label.toLowerCase()}</option>
                                {field.options?.map((o) => (
                                    <option key={o}>{o}</option>
                                ))}
                            </select>
                        ) : field.type === "textarea" ? (
                            <textarea
                                rows="3"
                                value={values[field.name] || ""}
                                onChange={(e) =>
                                    setValues({ ...values, [field.name]: e.target.value })
                                }
                            />
                        ) : (
                            <input
                                type={field.type || "text"}
                                value={values[field.name] || ""}
                                onChange={(e) =>
                                    setValues({ ...values, [field.name]: e.target.value })
                                }
                            />
                        )}
                    </label>
                ))}
            </div>
        </Modal>
    );
}

function Table({ columns, rows, onRowAction, compact = false }) {
    return (
        <div className="table-wrap">
            <table className={compact ? "table compact" : "table"}>
                <thead>
                    <tr>
                        {columns.map((c) => (
                            <th key={c.key}>{c.label}</th>
                        ))}
                        <th className="action-col"></th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => (
                        <tr key={row.id || i}>
                            {columns.map((c) => (
                                <td key={c.key}>
                                    {c.render ? c.render(row[c.key], row) : row[c.key]}
                                </td>
                            ))}
                            <td className="action-col">
                                <button
                                    className="icon-btn table-menu"
                                    onClick={() => onRowAction?.(row)}
                                    aria-label="Row actions"
                                >
                                    <MoreHorizontal size={18} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function Pagination({ count = 48 }) {
    const [page, setPage] = useState(1);
    return (
        <div className="pagination">
            <span>Showing 1–5 of {count} records</span>
            <div>
                <button
                    className="page-btn"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                >
                    Previous
                </button>
                {[1, 2, 3].map((n) => (
                    <button
                        key={n}
                        className={`page-number ${page === n ? "active" : ""}`}
                        onClick={() => setPage(n)}
                    >
                        {n}
                    </button>
                ))}
                <button className="page-btn" onClick={() => setPage((p) => p + 1)}>
                    Next
                </button>
            </div>
        </div>
    );
}

function EmptyState({ title, text }) {
    return (
        <div className="empty-state">
            <FileText size={28} />
            <strong>{title}</strong>
            <p>{text}</p>
        </div>
    );
}

function Dashboard() {
    const enrollment = [
        { date: "Sep 01", students: 10 },
        { date: "Sep 15", students: 11 },
        { date: "Oct 01", students: 25 },
        { date: "Oct 15", students: 10 },
        { date: "Nov 01", students: 5 },
        { date: "Nov 15", students: 30 },
    ];
    const attendance = [
        { day: "Mon", present: 96, absent: 3, late: 1 },
        { day: "Tue", present: 94, absent: 4, late: 2 },
        { day: "Wed", present: 97, absent: 2, late: 1 },
        { day: "Thu", present: 93, absent: 5, late: 2 },
        { day: "Fri", present: 95, absent: 3, late: 2 },
    ];
    return (
        <>
            <div className="metric-grid">
                {[
                    ["Total students", "795", "+6.3%", Users, "blue"],
                    ["Total teachers", "25", "+2 new", BriefcaseBusiness, "green"],
                    ["Total classes", "9", "Across 3 levels", School, "orange"],
                    ["Attendance today", "95.0%", "+0.8%", CalendarDays, "green"],
                ].map(([label, value, change, Icon, theme]) => (
                    <div className="metric" key={label}>
                        <div className={`metric-icon metric-${theme}`}>
                            <Icon size={20} />
                        </div>
                        <div>
                            <span>{label}</span>
                            <strong>{value}</strong>
                            <small className={change.startsWith("-") ? "negative" : ""}>
                                {change.startsWith("+") ? <ArrowUpRight size={13} /> : null}
                                {change}
                            </small>
                        </div>
                    </div>
                ))}
            </div>
            <div className="dashboard-grid">
                <section className="panel enrollment-panel">
                    <div className="panel-head">
                        <div>
                            <h2>Student enrollment</h2>
                            <p>Current academic year</p>
                        </div>
                        <button className="btn btn-secondary btn-small">
                            2026/2027 <ChevronDown size={14} />
                        </button>
                    </div>
                    <div className="chart-wrap">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={enrollment}
                                margin={{ top: 10, right: 8, left: -20, bottom: 0 }}
                            >
                                <defs>
                                    <linearGradient
                                        id="enrollmentFill"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop offset="0%" stopColor="#1034A6" stopOpacity="0.18" />
                                        <stop offset="100%" stopColor="#1034A6" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid stroke="#edf0f4" vertical={false} />
                                <XAxis
                                    dataKey="date"
                                    tickLine={false}
                                    axisLine={false}
                                    fontSize={12}
                                />
                                <YAxis tickLine={false} axisLine={false} fontSize={12} />
                                <Tooltip />
                                <Area
                                    type="monotone"
                                    dataKey="students"
                                    stroke="#1034A6"
                                    strokeWidth={2.5}
                                    fill="url(#enrollmentFill)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>
                <section className="panel">
                    <div className="panel-head">
                        <div>
                            <h2>Attendance summary</h2>
                            <p>This week</p>
                        </div>
                        <strong className="panel-stat">95.0%</strong>
                    </div>
                    <div className="chart-wrap">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={attendance}
                                margin={{ top: 10, right: 8, left: -24, bottom: 0 }}
                            >
                                <CartesianGrid stroke="#edf0f4" vertical={false} />
                                <XAxis
                                    dataKey="day"
                                    tickLine={false}
                                    axisLine={false}
                                    fontSize={12}
                                />
                                <YAxis
                                    domain={[0, 100]}
                                    tickLine={false}
                                    axisLine={false}
                                    fontSize={12}
                                />
                                <Tooltip />
                                <Legend
                                    verticalAlign="top"
                                    align="right"
                                    height={28}
                                    iconType="circle"
                                    iconSize={7}
                                    wrapperStyle={{ fontSize: "11px" }}
                                />
                                <Bar
                                    dataKey="present"
                                    name="Present"
                                    stackId="attendance"
                                    fill="#1034A6"
                                    barSize={26}
                                />
                                <Bar
                                    dataKey="late"
                                    name="Late"
                                    stackId="attendance"
                                    fill="#F79009"
                                    barSize={26}
                                />
                                <Bar
                                    dataKey="absent"
                                    name="Absent"
                                    stackId="attendance"
                                    fill="#D92D20"
                                    radius={[3, 3, 0, 0]}
                                    barSize={26}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
                <section className="panel performance-panel">
                    <div className="panel-head">
                        <div>
                            <h2>Academic performance</h2>
                            <p>Term 2 subject averages</p>
                        </div>
                        <button className="text-btn">
                            View report <ArrowUpRight size={14} />
                        </button>
                    </div>
                    <div className="subject-list">
                        {[
                            ["English", 82, "#1034A6"],
                            ["Mathematics", 76, "#1034A6"],
                            ["Integrated Science", 84, "#1034A6"],
                            ["Social Studies", 79, "#1034A6"],
                        ].map(([name, value, color]) => (
                            <div className="subject-row" key={name}>
                                <div>
                                    <span>{name}</span>
                                    <strong>{value}%</strong>
                                </div>
                                <div className="progress">
                                    <span style={{ width: `${value}%`, background: color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                <section className="panel activities-panel">
                    <div className="panel-head">
                        <div>
                            <h2>Recent activities</h2>
                            <p>Latest school updates</p>
                        </div>
                    </div>
                    <div className="activity-list">
                        <div>
                            <span className="activity-icon">
                                <UserPlus size={16} />
                            </span>
                            <p>
                                <strong>Abena Owusu</strong> was admitted to JHS 1
                                <small>12 minutes ago</small>
                            </p>
                        </div>
                        <div>
                            <span className="activity-icon">
                                <BookOpen size={16} />
                            </span>
                            <p>
                                <strong>Primary 6</strong> assessment scores were published
                                <small>34 minutes ago</small>
                            </p>
                        </div>
                        <div>
                            <span className="activity-icon">
                                <Megaphone size={16} />
                            </span>
                            <p>
                                <strong>Parents' meeting</strong> announcement was sent
                                <small>1 hour ago</small>
                            </p>
                        </div>
                        <div>
                            <span className="activity-icon">
                                <ShieldCheck size={16} />
                            </span>
                            <p>
                                <strong>Backup completed</strong> successfully
                                <small>3 hours ago</small>
                            </p>
                        </div>
                    </div>
                </section>
                <section className="panel tasks-panel">
                    <div className="panel-head">
                        <div>
                            <h2>Pending tasks</h2>
                            <p>Requires administrative attention</p>
                        </div>
                        <span className="count-badge">5</span>
                    </div>
                    <div className="task-list">
                        {[
                            ["Review new admissions", "5 items", "orange"],
                            ["Publish JHS 2 results", "Due Friday", "red"],
                            ["Approve staff leave", "3 requests", "amber"],
                            ["Verify KG attendance", "2 classes", "amber"],
                        ].map(([task, count, theme]) => (
                            <button key={task}>
                                <span className={`task-mark task-${theme}`} />
                                <p>
                                    <strong>{task}</strong>
                                    <small>{count}</small>
                                </p>
                                <ChevronRight size={16} />
                            </button>
                        ))}
                    </div>
                </section>
                <section className="panel quick-panel">
                    <div className="panel-head">
                        <div>
                            <h2>Quick actions</h2>
                            <p>Frequently used tasks</p>
                        </div>
                    </div>
                    <div className="quick-actions">
                        <button>
                            <UserPlus size={18} />
                            <span>Admit student</span>
                        </button>
                        <button>
                            <ClipboardCheck size={18} />
                            <span>Record attendance</span>
                        </button>
                        <button>
                            <Megaphone size={18} />
                            <span>New announcement</span>
                        </button>
                        <button>
                            <FileText size={18} />
                            <span>Generate report</span>
                        </button>
                    </div>
                </section>
            </div>
        </>
    );
}

function StudentsPage() {
    const [modal, setModal] = useState(false);
    const [query, setQuery] = useState("");
    const [rows, setRows] = useState(students);
    const filtered = useMemo(
        () =>
            rows.filter(
                (r) =>
                    r.name.toLowerCase().includes(query.toLowerCase()) ||
                    r.id.toLowerCase().includes(query.toLowerCase()),
            ),
        [rows, query],
    );
    function admit(values) {
        const name = values["Full name"] || "New Student";
        const initials = name
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 3)
            .map((part) => part[0].toUpperCase())
            .join("");
        const sequence = String(rows.length + 1).padStart(3, "0");
        setRows([
            {
                id: `${initials}/26/${sequence}`,
                name,
                cls: values.Class || "Primary 1",
                age: values.Age || "—",
                gender: values.Gender || "—",
                status: "Active",
                attendance: "—",
            },
            ...rows,
        ]);
        setModal(false);
    }
    return (
        <>
            <div className="toolbar">
                <div className="toolbar-search">
                    <Search size={16} />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by name or student ID"
                    />
                </div>
                <select aria-label="Filter by class">
                    <option>All classes</option>
                    <option>Primary</option>
                    <option>JHS</option>
                    <option>KG</option>
                </select>
                <select aria-label="Filter by status">
                    <option>All statuses</option>
                    <option>Active</option>
                    <option>Inactive</option>
                </select>
                <button className="btn btn-secondary">
                    <Download size={15} />
                    Export
                </button>
            </div>
            <section className="panel table-panel">
                <Table
                    columns={[
                        {
                            key: "id",
                            label: "Student ID",
                            render: (v) => <span className="mono">{v}</span>,
                        },
                        {
                            key: "name",
                            label: "Student",
                            render: (v, r) => (
                                <div className="person-cell">
                                    <span className="mini-avatar">
                                        {v
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")}
                                    </span>
                                    <div>
                                        <strong>{v}</strong>
                                        <small>
                                            {r.gender}, {r.age} years
                                        </small>
                                    </div>
                                </div>
                            ),
                        },
                        { key: "cls", label: "Class" },
                        { key: "attendance", label: "Attendance" },
                        {
                            key: "status",
                            label: "Status",
                            render: (v) => <Status value={v} />,
                        },
                    ]}
                    rows={filtered}
                />
                <Pagination count={rows.length} />
            </section>
            <FormModal
                open={modal}
                onClose={() => setModal(false)}
                title="Admit student"
                onSubmit={admit}
                fields={[
                    { name: "Full name", label: "Full name", required: true },
                    {
                        name: "Student ID",
                        label: "Student ID",
                        full: true,
                        required: true,
                    },
                    {
                        name: "Gender",
                        label: "Gender",
                        type: "select",
                        options: ["Female", "Male"],
                    },
                    { name: "Age", label: "Age", type: "number" },
                    {
                        name: "Class",
                        label: "Class",
                        type: "select",
                        required: true,
                        options: classNames,
                    },
                    { name: "Guardian", label: "Parent / guardian name", required: true },
                    {
                        name: "Address",
                        label: "Residential address",
                        type: "textarea",
                        full: true,
                    },
                ]}
            />
        </>
    );
}

function TeachersPage() {
    const [modal, setModal] = useState(false);
    const [query, setQuery] = useState("");
    const [rows, setRows] = useState(teachers);
    const filtered = rows.filter(
        (r) =>
            r.name.toLowerCase().includes(query.toLowerCase()) ||
            r.dept.toLowerCase().includes(query.toLowerCase()),
    );
    function register(values) {
        setRows([
            {
                id: `STF-${String(rows.length + 57).padStart(3, "0")}`,
                name: values["Full name"] || "New Teacher",
                dept: values.Department || "General",
                cls: values["Class assignment"] || "Not assigned",
                status: "Active",
                invited: "Pending",
            },
            ...rows,
        ]);
        setModal(false);
    }
    return (
        <>
            <div className="toolbar">
                <div className="toolbar-search">
                    <Search size={16} />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search teachers"
                    />
                </div>
                <select>
                    <option>All departments</option>
                    <option>Science</option>
                    <option>Mathematics</option>
                </select>
                <select>
                    <option>All statuses</option>
                    <option>Active</option>
                    <option>On leave</option>
                </select>
                <button className="btn btn-secondary">
                    <Download size={15} />
                    Export
                </button>
            </div>
            <section className="panel table-panel">
                <Table
                    columns={[
                        {
                            key: "id",
                            label: "Staff ID",
                            render: (v) => <span className="mono">{v}</span>,
                        },
                        {
                            key: "name",
                            label: "Teacher",
                            render: (v) => (
                                <div className="person-cell">
                                    <span className="mini-avatar teacher-avatar">
                                        {v
                                            .split(" ")
                                            .slice(-2)
                                            .map((n) => n[0])
                                            .join("")}
                                    </span>
                                    <strong>{v}</strong>
                                </div>
                            ),
                        },
                        { key: "dept", label: "Department" },
                        { key: "cls", label: "Class / subject assignment" },
                        {
                            key: "status",
                            label: "Status",
                            render: (v) => <Status value={v} />,
                        },
                        {
                            key: "invited",
                            label: "Invitation",
                            render: (v) => <Status value={v} />,
                        },
                    ]}
                    rows={filtered}
                />
                <Pagination count={rows.length} />
            </section>
            <FormModal
                open={modal}
                onClose={() => setModal(false)}
                title="Register teacher"
                onSubmit={register}
                fields={[
                    { name: "Full name", label: "Full name", required: true },
                    { name: "Email", label: "Work email", required: true },
                    { name: "Phone", label: "Phone number" },
                    {
                        name: "Department",
                        label: "Department",
                        type: "select",
                        options: [
                            "Mathematics",
                            "English",
                            "Science",
                            "Social Studies",
                            "ICT",
                            "Languages",
                        ],
                    },
                    {
                        name: "Class assignment",
                        label: "Class assignment",
                        type: "select",
                        options: [...classNames, "Not assigned"],
                    },
                    {
                        name: "Employment",
                        label: "Employment type",
                        type: "select",
                        options: ["Permanent", "Contract", "Part-time"],
                    },
                ]}
            />
        </>
    );
}

function DirectoryPage({ kind }) {
    return kind === "students" ? <StudentsPage /> : <TeachersPage />;
}

const pageNames = {
    dashboard: "Overview",
    students: "Students",
    teachers: "Teachers",
    "classes-subjects": "Classes & Subjects",
    curriculum: "Curriculum & Setup",
    "teaching-timetable": "Teaching Timetable",
    "examination-timetable": "Examination Timetable",
    attendance: "Attendance",
    announcements: "Announcements",
    "examinations-results": "Examinations & Results",
    "online-assessments": "Online Assessments",
    gradebook: "Digital Gradebook",
    "pupil-portfolios": "Pupil Portfolios",
    "mastery-progress": "Mastery & Progress",
    "school-reports": "School Reports",
    "academic-reports": "Academic Reports",
    "attendance-reports": "Attendance Reports",
    "teacher-reports": "Teacher Reports",
    "school-profile": "School Profile",
    "academic-settings": "Academic Settings",
    "user-accounts": "User Accounts",
    permissions: "Permissions",
    security: "Security",
    "audit-logs": "Audit Logs",
    backups: "Backups",
};

const pageDescriptions = {
    "classes-subjects":
        "Create classes, assign subjects and designate class teachers.",
    curriculum: "Manage curriculum coverage, competencies and academic setup.",
    "teaching-timetable":
        "Plan lessons and staff periods across the school week.",
    "examination-timetable":
        "Schedule examination papers, rooms and invigilators.",
    attendance: "Review daily registers and class attendance records.",
    announcements: "Create and distribute updates to selected recipients.",
    "examinations-results":
        "Manage exams, continuous assessment and report cards.",
    "online-assessments": "Create quizzes and monitor pupil submissions.",
    gradebook: "Enter and review subject assessment scores.",
    "pupil-portfolios": "View pupil work, achievements and learning history.",
    "mastery-progress": "Track competency progress and support needs.",
    "school-reports": "Generate whole-school operational reports.",
    "academic-reports": "Compare academic performance across levels.",
    "attendance-reports": "Analyse attendance trends and exceptions.",
    "teacher-reports": "Review staff deployment and performance.",
    "school-profile": "Maintain institution and administrator information.",
    "academic-settings": "Configure terms, grading and academic policies.",
    "user-accounts": "Manage administrator and staff accounts.",
    permissions: "Configure role-based access to school information.",
    security: "Control sign-in and account protection settings.",
    "audit-logs": "Review administrative activity across the system.",
    backups: "Manage scheduled and manual system backups.",
};

function FeaturePage({ slug }) {
    const [modal, setModal] = useState(false);
    const [toast, setToast] = useState("");
    const [selectedClass, setSelectedClass] = useState("Primary 5");
    const [generateAll, setGenerateAll] = useState(false);
    const title = pageNames[slug];
    const isAttendance = slug === "attendance";
    const isTimetable = slug === "teaching-timetable";
    const isReports = slug.endsWith("-reports") || slug === "school-reports";
    const fields = isAttendance
        ? [
            {
                name: "Date",
                label: "Attendance date",
                type: "date",
                required: true,
            },
            {
                name: "Class",
                label: "Class",
                type: "select",
                required: true,
                options: classNames,
            },
        ]
        : [
            { name: "Name", label: "Name", required: true },
            {
                name: "Category",
                label: "Category",
                type: "select",
                options: ["Academic", "Administrative", "School-wide"],
            },
            { name: "Details", label: "Details", type: "textarea", full: true },
        ];
    function submit() {
        setModal(false);
        setToast("Record saved successfully");
        setTimeout(() => setToast(""), 2500);
    }
    const rows = isAttendance
        ? [
            ["Primary 5", "32", "30", "1", "1", "94%"],
            ["JHS 1", "34", "32", "1", "1", "94%"],
            ["KG 2", "31", "29", "2", "0", "94%"],
            ["KG 2", "26", "25", "1", "0", "96%"],
        ]
        : isTimetable
            ? [
                ["Monday", "08:00–08:40", "JHS 1", "Mathematics", "Mrs. Frimpong"],
                ["Monday", "08:45–09:25", "JHS 1", "English", "Mr. Kofi"],
                ["Monday", "09:30–10:10", "JHS 1", "Integrated Science", "Ms. Addo"],
            ]
            : [
                ["Term 2", "Current", "2026/2027", "Active"],
                ["Term 1", "Completed", "2026/2027", "Closed"],
                ["Term 3", "Upcoming", "2026/2027", "Pending"],
            ];
    return (
        <>
            <div className="feature-summary">
                <p>{pageDescriptions[slug]}</p>
                {isTimetable && (
                    <div className="timetable-controls">
                        <select value={generateAll ? "all" : selectedClass} onChange={(event) => {
                            if (event.target.value === "all") {
                                setGenerateAll(true);
                            } else {
                                setGenerateAll(false);
                                setSelectedClass(event.target.value);
                            }
                        }}>
                            <option value="all">All classes</option>
                            {classNames.map((className) => (
                                <option value={className} key={className}>{className}</option>
                            ))}
                        </select>
                        <button className="btn btn-primary" onClick={() => {
                            setToast(generateAll ? "Timetables generated for all 9 classes" : `Timetable generated for ${selectedClass}`);
                            setTimeout(() => setToast(""), 2500);
                        }}>
                            <ClipboardCheck size={15} /> Generate timetable
                        </button>
                    </div>
                )}
                {isReports && (
                    <div>
                        <button className="btn btn-secondary">
                            <Printer size={15} />
                            Print
                        </button>
                        <button className="btn btn-primary">
                            <Download size={15} />
                            Export report
                        </button>
                    </div>
                )}
            </div>
            {isTimetable && (
                <section className="timetable timetable-reference">
                    <div className="timetable-heading">
                        <strong>{generateAll ? "TIMETABLES FOR ALL 9 CLASSES" : `TIME - TABLE FOR ${selectedClass.toUpperCase()}`}</strong>
                    </div>
                    <div className="timetable-scroll">
                        <div className="schedule-grid">
                            <div className="schedule-cell schedule-periods">PERIODS</div>
                            {[
                                ["1", "7:00 - 7:30"], ["2", "7:30 - 8:00"],
                                ["3", "8:00 - 8:30"], ["4", "8:30 - 9:00"],
                                ["5", "9:00 - 9:30"], ["BREAK", "9:30 - 10:00"],
                                ["6", "10:00 - 10:30"], ["7", "10:30 - 11:00"],
                                ["8", "11:00 - 11:30"], ["9", "11:30 - 12:00"],
                                ["LUNCH", "12:00 - 12:30"], ["10", "12:30 - 1:00"],
                                ["11", "1:00 - 1:30"], ["12", "1:30 - 2:00"],
                                ["CO-CURRICULAR", "2:00 - 2:40"],
                            ].map(([period, time]) => (
                                <div className="schedule-cell schedule-time" key={period}>
                                    <b>{period}</b><span>{time}</span>
                                </div>
                            ))}

                            {[
                                ["Monday", ["Assembly", "Mathematics", "Mathematics", "English & Literacy", "Language & Literacy", "BREAK", "Science", "Creative Art", "Our World, Our People", "Our World, Our People", "LUNCH", "Creative Art", "Creative Art", "Sustenance Learning", "Clubs"]],
                                ["Tuesday", ["Assembly", "Language & Literacy", "Language & Literacy", "Mathematics", "Mathematics", "BREAK", "Language & Literacy", "Language & Literacy", "Science", "Science", "LUNCH", "History", "History", "Life & Psychological Skills", "Clubs"]],
                                ["Wednesday", ["Assembly", "Worship", "Language & Literacy", "Science", "Science", "BREAK", "Mathematics", "Mathematics", "Our World, Our People", "Our World, Our People", "LUNCH", "Language & Literacy", "Language & Literacy", "Professional Learning (PLC)", "Clubs"]],
                                ["Thursday", ["Assembly", "Mathematics", "Mathematics", "Language & Literacy", "Language & Literacy", "BREAK", "Our World, Our People", "Our World, Our People", "Language & Literacy", "Language & Literacy", "LUNCH", "RME", "RME", "Research, Science, Age, Community Project", "Clubs"]],
                                ["Friday", ["Assembly", "Physical Education", "Physical Education", "History", "History", "BREAK", "Language & Literacy", "Mathematics", "Mathematics", "Mathematics", "LUNCH", "Creative Art", "Creative Art", "Entrepreneurship, Development, Evidence and Counselling", "Clubs"]],
                            ].map(([day, subjects]) => (
                                <React.Fragment key={day}>
                                    <div className="schedule-cell schedule-day">{day}</div>
                                    {subjects.map((subject, index) => (
                                        <div className={`schedule-cell schedule-subject ${subject === "BREAK" || subject === "LUNCH" ? "schedule-break" : ""}`} key={`${day}-${index}`}>
                                            {subject}
                                        </div>
                                    ))}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </section>
            )}
            {!isTimetable && (
                <section className="panel table-panel">
                    <div className="panel-head compact-head">
                        <div>
                            <h2>{title}</h2>
                            <p>
                                {isAttendance
                                    ? "Register and daily attendance review"
                                    : "Current records and configuration"}
                            </p>
                        </div>
                        <div className="inline-actions">
                            <button className="icon-btn">
                                <Filter size={17} />
                            </button>
                            <button className="icon-btn">
                                <SlidersHorizontal size={17} />
                            </button>
                        </div>
                    </div>
                    {isAttendance ? (
                        <Table
                            columns={[
                                { key: "0", label: "Class" },
                                { key: "1", label: "Enrolled" },
                                { key: "2", label: "Present" },
                                { key: "3", label: "Absent" },
                                { key: "4", label: "Late" },
                                { key: "5", label: "Attendance" },
                            ]}
                            rows={rows.map((r, i) => ({
                                0: r[0],
                                1: r[1],
                                2: r[2],
                                3: r[3],
                                4: r[4],
                                5: r[5],
                                id: i,
                            }))}
                            compact
                        />
                    ) : (
                        <Table
                            columns={rows[0].map((_, i) => ({
                                key: String(i),
                                label:
                                    ["Name / Term", "Status", "Academic year", "State"][i] ||
                                    `Column ${i + 1}`,
                            }))}
                            rows={rows.map((r, i) => ({
                                0: r[0],
                                1: r[1],
                                2: r[2],
                                3: r[3],
                                id: i,
                            }))}
                        />
                    )}
                    <Pagination count={36} />
                </section>
            )}
            <FormModal
                open={modal}
                onClose={() => setModal(false)}
                title={
                    isAttendance
                        ? "Record attendance"
                        : `Create ${title.toLowerCase().replace("&", "and")}`
                }
                onSubmit={submit}
                fields={fields}
            />
            {toast && (
                <div className="toast">
                    <CircleCheck size={17} />
                    {toast}
                </div>
            )}
        </>
    );
}

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [globalModal, setGlobalModal] = useState(false);
    const [toast, setToast] = useState("");
    const location = useLocation();
    if (location.pathname === "/" || location.pathname === "/login") {
        return <LoginPage />;
    }
    const slug = location.pathname.split("/")[1] || "dashboard";
    const title = pageNames[slug] || "Overview";
    const action =
        slug === "dashboard"
            ? null
            : slug === "students"
                ? "Admit student"
                : slug === "teachers"
                    ? "Register teacher"
                    : slug === "attendance"
                        ? "Record attendance"
                        : slug.includes("timetable")
                            ? "Add schedule"
                            : slug === "announcements"
                                ? "Create announcement"
                                : slug === "examinations-results"
                                    ? "Create examination"
                                    : slug === "online-assessments"
                                        ? "Create assessment"
                                        : slug === "gradebook"
                                            ? "Add assessment"
                                            : slug === "audit-logs" ||
                                                slug === "backups" ||
                                                slug === "permissions" ||
                                                slug === "security" ||
                                                slug === "school-profile" ||
                                                slug === "academic-settings"
                                                ? null
                                                : "Create new";
    function openAction() {
        setGlobalModal(true);
    }
    function submit() {
        setGlobalModal(false);
        setToast("Record saved successfully");
        setTimeout(() => setToast(""), 2500);
    }
    return (
        <div className="app-shell">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            <main className="main-shell">
                <Header
                    onMenu={() => setSidebarOpen(true)}
                    title={title}
                    action={action}
                    onAction={openAction}
                />
                <div className="content">
                    {location.pathname === "/" && <Navigate to="/dashboard" replace />}
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route
                            path="/students"
                            element={<DirectoryPage kind="students" />}
                        />
                        <Route
                            path="/teachers"
                            element={<DirectoryPage kind="teachers" />}
                        />
                        {Object.keys(pageNames)
                            .filter((k) => !["dashboard", "students", "teachers"].includes(k))
                            .map((k) => (
                                <Route
                                    key={k}
                                    path={`/${k}`}
                                    element={<FeaturePage slug={k} />}
                                />
                            ))}
                        <Route
                            path="*"
                            element={
                                <EmptyState
                                    title="Page not found"
                                    text="The requested administration page does not exist."
                                />
                            }
                        />
                    </Routes>
                </div>
            </main>
            {globalModal && (
                <FormModal
                    open={globalModal}
                    onClose={() => setGlobalModal(false)}
                    title={
                        action?.replace(/^(Admit|Register|Record|Add|Create)/, "Create") ||
                        "Create record"
                    }
                    onSubmit={submit}
                    fields={[
                        { name: "Name", label: "Name / title", required: true },
                        {
                            name: "Category",
                            label: "Category",
                            type: "select",
                            options: ["Academic", "Administrative", "School-wide"],
                        },
                        { name: "Details", label: "Details", type: "textarea", full: true },
                    ]}
                />
            )}
            {toast && (
                <div className="toast">
                    <CircleCheck size={17} />
                    {toast}
                </div>
            )}
        </div>
    );
}

export default App;
