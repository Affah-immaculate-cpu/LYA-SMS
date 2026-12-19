import { useState } from "react";
import {
    ArrowRight,
    Eye,
    EyeOff,
    GraduationCap,
    LockKeyhole,
    Mail,
    ShieldCheck,
    UsersRound,
} from "lucide-react";

const roles = [
    { id: "admin", label: "Admin", icon: ShieldCheck },
    { id: "parent", label: "Parent", icon: UsersRound },
    { id: "teacher", label: "Teacher", icon: GraduationCap },
];

const roleCopy = {
    admin: { title: "Welcome back", description: "Sign in to manage your school." },
    parent: { title: "Welcome back", description: "Sign in to follow your child's school journey." },
    teacher: { title: "Welcome back", description: "Sign in to get to your classes and students." },
};

export default function LoginPage() {
    const [role, setRole] = useState("admin");
    const [showPassword, setShowPassword] = useState(false);
    const [notice, setNotice] = useState("");
    const [remember, setRemember] = useState(true);

    function handleSubmit(event) {
        event.preventDefault();
        setNotice("Sign-in is not connected yet. Please contact your school administrator.");
    }

    return (
        <main className="login-page">
            <section className="login-story" aria-label="LYA School Management">
                <header className="login-brand">
                    <img className="login-school-logo" src="/images/school-logo.png" alt="Learn Young Academy" />
                </header>

                <div className="login-story-copy">
                    <h1>One school.<br />Every connection.</h1>
                    <p>A shared space to help every learner thrive.</p>
                </div>

                <div className="login-photo">
                    <img src="/images/student.jpg" alt="A student reading in class" />
                    <span>Learning starts with possibility.</span>
                </div>
            </section>

            <section className="login-panel">
                <div className="login-form-wrap">
                    <div className="login-mobile-brand">
                        <img className="login-school-logo" src="/images/school-logo.png" alt="Learn Young Academy" />
                    </div>
                    <div className="login-mobile-photo">
                        <img src="/images/student.jpg" alt="A student reading in class" />
                    </div>

                    <div className="login-heading">
                        <span className="login-welcome">LYA SCHOOL PORTAL</span>
                        <h2>{roleCopy[role].title}</h2>
                        <p>{roleCopy[role].description}</p>
                    </div>

                    <div className="login-role-picker" role="tablist" aria-label="Choose your account type">
                        {roles.map(({ id, label, icon: Icon }) => (
                            <button
                                key={id}
                                type="button"
                                role="tab"
                                aria-selected={role === id}
                                className={role === id ? "login-role active" : "login-role"}
                                onClick={() => { setRole(id); setNotice(""); }}
                            >
                                <Icon size={16} strokeWidth={1.8} />
                                {label}
                            </button>
                        ))}
                    </div>

                    <form className="login-form" onSubmit={handleSubmit}>
                        <label htmlFor="login-identity">{role === "parent" ? "Email or phone number" : "Email address"}</label>
                        <div className="login-input-wrap">
                            <Mail size={17} aria-hidden="true" />
                            <input
                                id="login-identity"
                                name="identity"
                                type={role === "parent" ? "text" : "email"}
                                autoComplete="username"
                                placeholder={role === "parent" ? "you@example.com or phone number" : "name@school.edu"}
                                required
                            />
                        </div>

                        <div className="login-password-label">
                            <label htmlFor="login-password">Password</label>
                            <button type="button" className="login-link" onClick={() => setNotice("Please contact your school administrator to reset your password.")}>Forgot password?</button>
                        </div>
                        <div className="login-input-wrap">
                            <LockKeyhole size={17} aria-hidden="true" />
                            <input
                                id="login-password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                required
                            />
                            <button
                                className="login-reveal"
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                            </button>
                        </div>

                        <label className="login-remember">
                            <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
                            <span>Remember me</span>
                        </label>

                        {notice && <p className="login-notice" role="status">{notice}</p>}

                        <button className="login-submit" type="submit">
                            Sign in <ArrowRight size={17} />
                        </button>
                    </form>

                    <p className="login-help">Need access? <a href="mailto:schooloffice@lya.edu">Contact your school</a></p>
                    <p className="login-security"><ShieldCheck size={15} /> Your school account is protected</p>
                </div>
                <footer className="login-footer"><span>© 2026 LYA School Management</span><a href="mailto:schooloffice@lya.edu">Help</a></footer>
            </section>
        </main>
    );
}