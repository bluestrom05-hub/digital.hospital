import { useState, useEffect, useRef } from "react";

// ============================================================
// DIGITAL HOSPITAL — Complete HealthTech Application
// ============================================================

const COLORS = {
  primary: "#DC2626",
  primaryDark: "#991B1B",
  primaryLight: "#FEE2E2",
  accent: "#EF4444",
  white: "#FFFFFF",
  offWhite: "#FFF9F9",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray400: "#9CA3AF",
  gray600: "#4B5563",
  gray800: "#1F2937",
  success: "#10B981",
  warning: "#F59E0B",
  info: "#3B82F6",
  purple: "#8B5CF6",
};

// ──────────────────────────────────────────────
// MOCK DATA
// ──────────────────────────────────────────────
const MOCK_PATIENTS = [
  { id: 1, name: "Ahmed Khan", age: 45, gender: "Male", blood: "B+", phone: "+92-300-1234567", email: "ahmed@email.com", conditions: ["Hypertension", "Type 2 Diabetes"], vitals: { bp: "138/88", glucose: 142, hr: 82, weight: 78, spo2: 97 }, lastVisit: "2025-02-10", avatar: "AK" },
  { id: 2, name: "Sara Malik", age: 32, gender: "Female", blood: "O+", phone: "+92-321-9876543", email: "sara@email.com", conditions: ["Asthma"], vitals: { bp: "118/76", glucose: 95, hr: 74, weight: 58, spo2: 99 }, lastVisit: "2025-02-18", avatar: "SM" },
  { id: 3, name: "Usman Ali", age: 60, gender: "Male", blood: "A-", phone: "+92-333-5678901", email: "usman@email.com", conditions: ["Heart Disease", "Arthritis"], vitals: { bp: "145/92", glucose: 128, hr: 68, weight: 85, spo2: 95 }, lastVisit: "2025-02-22", avatar: "UA" },
];

const MOCK_DOCTORS = [
  { id: 1, name: "Dr. Fatima Noor", specialty: "Cardiologist", exp: "12 yrs", rating: 4.9, fee: 1500, available: true, avatar: "FN", patients: 234, education: "MBBS, FCPS Cardiology", hospital: "Shifa International" },
  { id: 2, name: "Dr. Bilal Rashid", specialty: "Endocrinologist", exp: "8 yrs", rating: 4.7, fee: 1200, available: true, avatar: "BR", patients: 189, education: "MBBS, FCPS Medicine", hospital: "Aga Khan Hospital" },
  { id: 3, name: "Dr. Ayesha Siddiq", specialty: "General Physician", exp: "5 yrs", rating: 4.8, fee: 800, available: false, avatar: "AS", patients: 312, education: "MBBS, MCPS", hospital: "CMH Rawalpindi" },
  { id: 4, name: "Dr. Tariq Mehmood", specialty: "Neurologist", exp: "15 yrs", rating: 4.9, fee: 2000, available: true, avatar: "TM", patients: 156, education: "MBBS, FCPS Neurology", hospital: "PNS Shifa" },
];

const MOCK_APPOINTMENTS = [
  { id: 1, patient: "Ahmed Khan", doctor: "Dr. Fatima Noor", date: "2025-03-05", time: "10:00 AM", type: "Online", status: "Confirmed", fee: 1500 },
  { id: 2, patient: "Sara Malik", doctor: "Dr. Bilal Rashid", date: "2025-03-06", time: "2:30 PM", type: "Offline", status: "Pending", fee: 1200 },
  { id: 3, patient: "Usman Ali", doctor: "Dr. Fatima Noor", date: "2025-03-07", time: "11:00 AM", type: "Online", status: "Confirmed", fee: 1500 },
];

const MOCK_MEDICINES = [
  { name: "Metformin 500mg", time: "8:00 AM", frequency: "Twice daily", status: "taken" },
  { name: "Amlodipine 5mg", time: "9:00 PM", frequency: "Once daily", status: "pending" },
  { name: "Aspirin 75mg", time: "1:00 PM", frequency: "Once daily", status: "pending" },
  { name: "Atorvastatin 20mg", time: "9:00 PM", frequency: "Once daily", status: "pending" },
];

const VACCINATIONS = [
  { name: "COVID-19 Booster", dueDate: "2025-04-01", status: "upcoming" },
  { name: "Influenza", dueDate: "2025-03-15", status: "due" },
  { name: "Hepatitis B (3rd dose)", dueDate: "2025-05-10", status: "upcoming" },
  { name: "Tetanus", dueDate: "2024-11-20", status: "completed" },
];

const VITALS_HISTORY = [
  { date: "Feb 25", bp: 138, glucose: 142, hr: 82 },
  { date: "Feb 20", bp: 142, glucose: 155, hr: 86 },
  { date: "Feb 15", bp: 136, glucose: 138, hr: 80 },
  { date: "Feb 10", bp: 145, glucose: 162, hr: 88 },
  { date: "Feb 05", bp: 140, glucose: 148, hr: 84 },
];

const SYMPTOMS_DB = {
  fever: { conditions: ["Flu", "COVID-19", "Typhoid"], severity: "moderate", advice: "Rest, hydrate well. If temperature exceeds 103°F, seek immediate care." },
  "chest pain": { conditions: ["Angina", "GERD", "Anxiety"], severity: "high", advice: "⚠️ Seek immediate medical attention. Do not ignore chest pain." },
  headache: { conditions: ["Tension headache", "Migraine", "Hypertension"], severity: "low", advice: "Rest in a dark room, stay hydrated. Consult if recurring." },
  fatigue: { conditions: ["Anemia", "Thyroid disorder", "Diabetes"], severity: "moderate", advice: "Blood tests recommended. Check hemoglobin and thyroid levels." },
  cough: { conditions: ["Upper respiratory infection", "Asthma", "GERD"], severity: "low", advice: "Stay hydrated, use honey-lemon. See doctor if lasting >2 weeks." },
  "shortness of breath": { conditions: ["Asthma", "Heart failure", "Pneumonia"], severity: "high", advice: "⚠️ Seek urgent care. Could indicate serious cardiopulmonary issue." },
};

// ──────────────────────────────────────────────
// UTILITY COMPONENTS
// ──────────────────────────────────────────────
const Badge = ({ color, children }) => {
  const colors = {
    green: { bg: "#D1FAE5", text: "#065F46" },
    red: { bg: "#FEE2E2", text: "#991B1B" },
    yellow: { bg: "#FEF3C7", text: "#92400E" },
    blue: { bg: "#DBEAFE", text: "#1E40AF" },
    purple: { bg: "#EDE9FE", text: "#5B21B6" },
    gray: { bg: "#F3F4F6", text: "#374151" },
  };
  const c = colors[color] || colors.gray;
  return (
    <span style={{ background: c.bg, color: c.text, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, letterSpacing: 0.3 }}>
      {children}
    </span>
  );
};

const Card = ({ children, style = {} }) => (
  <div style={{ background: COLORS.white, borderRadius: 16, padding: 20, boxShadow: "0 2px 12px rgba(220,38,38,0.07)", border: "1px solid #FEE2E2", ...style }}>
    {children}
  </div>
);

const StatCard = ({ icon, label, value, sub, color = COLORS.primary }) => (
  <Card style={{ display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
      {icon}
    </div>
    <div>
      <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.gray800 }}>{value}</div>
      <div style={{ fontSize: 13, color: COLORS.gray600, fontWeight: 600 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: COLORS.gray400 }}>{sub}</div>}
    </div>
  </Card>
);

const Avatar = ({ initials, size = 40, color = COLORS.primary }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: `linear-gradient(135deg, ${color}, ${color}aa)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: size * 0.35, flexShrink: 0 }}>
    {initials}
  </div>
);

const Button = ({ children, onClick, variant = "primary", size = "md", style = {}, disabled = false }) => {
  const sizes = { sm: { padding: "6px 14px", fontSize: 12 }, md: { padding: "10px 20px", fontSize: 14 }, lg: { padding: "14px 28px", fontSize: 16 } };
  const variants = {
    primary: { background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`, color: "#fff", border: "none" },
    outline: { background: "transparent", color: COLORS.primary, border: `2px solid ${COLORS.primary}` },
    ghost: { background: "transparent", color: COLORS.gray600, border: "none" },
    success: { background: "linear-gradient(135deg, #10B981, #059669)", color: "#fff", border: "none" },
    warning: { background: "linear-gradient(135deg, #F59E0B, #D97706)", color: "#fff", border: "none" },
    danger: { background: "linear-gradient(135deg, #EF4444, #DC2626)", color: "#fff", border: "none" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...sizes[size], ...variants[variant], borderRadius: 10, fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.6 : 1, transition: "all 0.2s", fontFamily: "inherit", ...style }}>
      {children}
    </button>
  );
};

const Input = ({ label, value, onChange, type = "text", placeholder = "", style = {} }) => (
  <div style={{ marginBottom: 14 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: COLORS.gray600, marginBottom: 6 }}>{label}</label>}
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `2px solid ${COLORS.gray200}`, fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box", transition: "border 0.2s", ...style }}
      onFocus={e => e.target.style.border = `2px solid ${COLORS.primary}`}
      onBlur={e => e.target.style.border = `2px solid ${COLORS.gray200}`}
    />
  </div>
);

const MiniBarChart = ({ data, color }) => {
  const max = Math.max(...data);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 40 }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, background: `${color}${i === data.length - 1 ? "ff" : "55"}`, borderRadius: "3px 3px 0 0", height: `${(v / max) * 100}%`, minHeight: 4, transition: "height 0.5s" }} />
      ))}
    </div>
  );
};

// ──────────────────────────────────────────────
// SECTIONS / PAGES
// ──────────────────────────────────────────────

// LOGIN
const LoginPage = ({ onLogin }) => {
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const credentials = {
    admin: { email: "admin@digitalhospital.pk", pass: "Admin@2025" },
    patient: { email: "patient@demo.com", pass: "demo123" },
    doctor: { email: "doctor@demo.com", pass: "demo123" },
    hospital: { email: "hospital@demo.com", pass: "demo123" },
  };

  const handleLogin = () => {
    const cred = credentials[role];
    if (email === cred.email && pass === cred.pass) {
      onLogin(role);
    } else {
      setError("Invalid credentials. Try the demo credentials shown below.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #1a0000 0%, #DC2626 50%, #991B1B 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 80, height: 80, borderRadius: 24, background: "rgba(255,255,255,0.15)", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(10px)", border: "2px solid rgba(255,255,255,0.3)", fontSize: 36 }}>
            🏥
          </div>
          <h1 style={{ color: "#fff", fontSize: 32, fontWeight: 900, margin: 0, letterSpacing: -1 }}>Digital Hospital</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", margin: "8px 0 0", fontSize: 14 }}>Your Complete Healthcare Platform</p>
        </div>

        <div style={{ background: "rgba(255,255,255,0.95)", borderRadius: 24, padding: 32, boxShadow: "0 25px 60px rgba(0,0,0,0.3)" }}>
          <h2 style={{ margin: "0 0 20px", color: COLORS.gray800, fontSize: 20, fontWeight: 800 }}>Sign In</h2>

          {/* Role Selector */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
            {["patient", "doctor", "hospital", "admin"].map(r => (
              <button key={r} onClick={() => setRole(r)} style={{ padding: "10px 8px", borderRadius: 10, border: `2px solid ${role === r ? COLORS.primary : COLORS.gray200}`, background: role === r ? COLORS.primaryLight : "transparent", color: role === r ? COLORS.primary : COLORS.gray600, fontWeight: 700, cursor: "pointer", fontSize: 13, textTransform: "capitalize", transition: "all 0.2s", fontFamily: "inherit" }}>
                {r === "patient" ? "🏃 Patient" : r === "doctor" ? "👨‍⚕️ Doctor" : r === "hospital" ? "🏨 Hospital" : "🔐 Admin"}
              </button>
            ))}
          </div>

          <Input label="Email" value={email} onChange={setEmail} type="email" placeholder={credentials[role].email} />
          <Input label="Password" value={pass} onChange={setPass} type="password" placeholder="Enter password" />

          {error && <div style={{ background: "#FEE2E2", color: "#991B1B", padding: "10px 14px", borderRadius: 10, marginBottom: 16, fontSize: 13, fontWeight: 600 }}>{error}</div>}

          <Button onClick={handleLogin} style={{ width: "100%", marginBottom: 16 }} size="lg">Sign In →</Button>

          <div style={{ background: COLORS.gray50, borderRadius: 10, padding: 12, fontSize: 12, color: COLORS.gray600 }}>
            <strong style={{ color: COLORS.primary }}>Demo: </strong>{credentials[role].email} / {credentials[role].pass}
          </div>
        </div>
      </div>
    </div>
  );
};

// PATIENT DASHBOARD
const PatientDashboard = ({ onLogout }) => {
  const [tab, setTab] = useState("overview");
  const patient = MOCK_PATIENTS[0];

  const tabs = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "vitals", label: "Vitals", icon: "💓" },
    { id: "schedule", label: "Health Schedule", icon: "📋" },
    { id: "appointments", label: "Appointments", icon: "📅" },
    { id: "doctors", label: "Find Doctors", icon: "👨‍⚕️" },
    { id: "medicines", label: "Medicines", icon: "💊" },
    { id: "records", label: "Records", icon: "📁" },
    { id: "ai", label: "AI Health", icon: "🤖" },
    { id: "vaccinations", label: "Vaccines", icon: "💉" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: COLORS.offWhite, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width: 240, background: `linear-gradient(180deg, #1a0000 0%, ${COLORS.primaryDark} 100%)`, padding: "20px 0", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", letterSpacing: -0.5 }}>🏥 Digital Hospital</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>Patient Portal</div>
        </div>
        <div style={{ padding: "12px 12px", flex: 1 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: "none", background: tab === t.id ? "rgba(255,255,255,0.15)" : "transparent", color: tab === t.id ? "#fff" : "rgba(255,255,255,0.6)", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: tab === t.id ? 700 : 500, marginBottom: 2, textAlign: "left", transition: "all 0.15s", fontFamily: "inherit" }}>
              <span style={{ fontSize: 16 }}>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>
        <div style={{ padding: "12px 12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <Avatar initials={patient.avatar} size={36} />
            <div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{patient.name}</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>{patient.age} yrs • {patient.blood}</div>
            </div>
          </div>
          <button onClick={onLogout} style={{ width: "100%", padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>← Log Out</button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ padding: "28px 28px" }}>
          {tab === "overview" && <PatientOverview patient={patient} />}
          {tab === "vitals" && <VitalsTracker patient={patient} />}
          {tab === "schedule" && <HealthSchedule patient={patient} />}
          {tab === "appointments" && <AppointmentsView />}
          {tab === "doctors" && <DoctorDiscovery />}
          {tab === "medicines" && <MedicineReminders />}
          {tab === "records" && <MedicalRecords />}
          {tab === "ai" && <AIHealthAssistant patient={patient} />}
          {tab === "vaccinations" && <VaccinationTracker />}
        </div>
      </div>
    </div>
  );
};

const PatientOverview = ({ patient }) => (
  <div>
    <div style={{ marginBottom: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: 900, color: COLORS.gray800, margin: 0 }}>Good Morning, {patient.name.split(" ")[0]} 👋</h1>
      <p style={{ color: COLORS.gray400, margin: "6px 0 0", fontSize: 14 }}>Here's your health summary for today</p>
    </div>

    {/* Alert Banner */}
    <div style={{ background: "linear-gradient(135deg, #FEF3C7, #FFFBEB)", border: "1px solid #FCD34D", borderRadius: 14, padding: "14px 18px", marginBottom: 24, display: "flex", alignItems: "center", gap: 12 }}>
      <span style={{ fontSize: 22 }}>⚠️</span>
      <div>
        <strong style={{ color: "#92400E", fontSize: 14 }}>Health Alert:</strong>
        <span style={{ color: "#78350F", fontSize: 13, marginLeft: 6 }}>Your blood pressure reading (138/88) is slightly elevated. Please monitor closely and take prescribed medication.</span>
      </div>
    </div>

    {/* Stats */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
      <StatCard icon="🩸" label="Blood Pressure" value="138/88" sub="mmHg — Elevated" color={COLORS.warning} />
      <StatCard icon="🍬" label="Blood Glucose" value="142" sub="mg/dL — Pre-Diabetic" color={COLORS.primary} />
      <StatCard icon="❤️" label="Heart Rate" value="82" sub="bpm — Normal" color={COLORS.success} />
      <StatCard icon="🫁" label="SpO2" value="97%" sub="— Normal" color={COLORS.info} />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
      {/* Active Conditions */}
      <Card>
        <h3 style={{ margin: "0 0 14px", color: COLORS.gray800, fontSize: 16, fontWeight: 800 }}>🩺 Active Conditions</h3>
        {patient.conditions.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: i < patient.conditions.length - 1 ? `1px solid ${COLORS.gray100}` : "none" }}>
            <span style={{ fontSize: 14, color: COLORS.gray700, fontWeight: 600 }}>{c}</span>
            <Badge color="red">Active</Badge>
          </div>
        ))}
      </Card>

      {/* Today's Medicines */}
      <Card>
        <h3 style={{ margin: "0 0 14px", color: COLORS.gray800, fontSize: 16, fontWeight: 800 }}>💊 Today's Medicines</h3>
        {MOCK_MEDICINES.slice(0, 3).map((m, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 2 ? `1px solid ${COLORS.gray100}` : "none" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.gray800 }}>{m.name}</div>
              <div style={{ fontSize: 11, color: COLORS.gray400 }}>{m.time}</div>
            </div>
            <Badge color={m.status === "taken" ? "green" : "yellow"}>{m.status}</Badge>
          </div>
        ))}
      </Card>
    </div>

    {/* Next Appointment */}
    <Card style={{ background: `linear-gradient(135deg, ${COLORS.primaryLight}, #fff)`, border: `1px solid ${COLORS.primary}33` }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 40 }}>📅</div>
          <div>
            <div style={{ fontSize: 12, color: COLORS.primary, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Next Appointment</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.gray800 }}>Dr. Fatima Noor — Cardiologist</div>
            <div style={{ fontSize: 13, color: COLORS.gray600 }}>March 5, 2025 • 10:00 AM • Video Consultation</div>
          </div>
        </div>
        <Button size="sm">Join Call 📹</Button>
      </div>
    </Card>
  </div>
);

const VitalsTracker = ({ patient }) => {
  const [bp, setBp] = useState("");
  const [glucose, setGlucose] = useState("");
  const [hr, setHr] = useState("");
  const [added, setAdded] = useState(false);

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>💓 Vitals Tracker</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Blood Pressure", value: "138/88 mmHg", icon: "🩸", trend: "↑ +2 from last", color: COLORS.warning },
          { label: "Blood Glucose", value: "142 mg/dL", icon: "🍬", trend: "↑ +7 from last", color: COLORS.primary },
          { label: "Heart Rate", value: "82 bpm", icon: "❤️", trend: "→ Stable", color: COLORS.success },
          { label: "Weight", value: "78 kg", icon: "⚖️", trend: "↓ -0.5 kg", color: COLORS.info },
        ].map((v, i) => (
          <Card key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{v.icon}</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: v.color }}>{v.value}</div>
            <div style={{ fontSize: 12, color: COLORS.gray600, fontWeight: 600, marginBottom: 4 }}>{v.label}</div>
            <div style={{ fontSize: 11, color: COLORS.gray400 }}>{v.trend}</div>
          </Card>
        ))}
      </div>

      {/* Chart Visualization */}
      <Card style={{ marginBottom: 20 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>📈 Vitals History (Last 5 readings)</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {[
            { label: "Blood Pressure (Systolic)", data: VITALS_HISTORY.map(v => v.bp), color: COLORS.warning },
            { label: "Blood Glucose", data: VITALS_HISTORY.map(v => v.glucose), color: COLORS.primary },
            { label: "Heart Rate", data: VITALS_HISTORY.map(v => v.hr), color: COLORS.success },
          ].map((chart, i) => (
            <div key={i}>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.gray600, marginBottom: 8 }}>{chart.label}</div>
              <MiniBarChart data={chart.data} color={chart.color} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                {VITALS_HISTORY.map((v, j) => (
                  <span key={j} style={{ fontSize: 9, color: COLORS.gray400 }}>{v.date.split(" ")[1]}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: COLORS.gray50 }}>
                {["Date", "BP (mmHg)", "Glucose (mg/dL)", "Heart Rate (bpm)"].map(h => (
                  <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: COLORS.gray600, fontWeight: 700, fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {VITALS_HISTORY.map((v, i) => (
                <tr key={i} style={{ borderTop: `1px solid ${COLORS.gray100}` }}>
                  <td style={{ padding: "8px 12px", color: COLORS.gray800 }}>{v.date}</td>
                  <td style={{ padding: "8px 12px", color: v.bp > 140 ? COLORS.primary : COLORS.success, fontWeight: 700 }}>{v.bp}/{v.bp - 50}</td>
                  <td style={{ padding: "8px 12px", color: v.glucose > 140 ? COLORS.warning : COLORS.success, fontWeight: 700 }}>{v.glucose}</td>
                  <td style={{ padding: "8px 12px", color: COLORS.gray800 }}>{v.hr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Log New Vital */}
      <Card>
        <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>➕ Log New Reading</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          <Input label="Blood Pressure (e.g. 120/80)" value={bp} onChange={setBp} placeholder="120/80" />
          <Input label="Blood Glucose (mg/dL)" value={glucose} onChange={setGlucose} placeholder="95" type="number" />
          <Input label="Heart Rate (bpm)" value={hr} onChange={setHr} placeholder="72" type="number" />
        </div>
        {added && <div style={{ background: "#D1FAE5", color: "#065F46", padding: "10px 14px", borderRadius: 10, marginBottom: 12, fontSize: 13, fontWeight: 600 }}>✅ Vital reading saved successfully!</div>}
        <Button onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 3000); }}>Save Reading</Button>
      </Card>
    </div>
  );
};

const HealthSchedule = ({ patient }) => {
  const schedule = {
    morning: [
      { time: "6:00 AM", activity: "Wake up & 10 min light stretching", type: "exercise", icon: "🧘" },
      { time: "6:15 AM", activity: "Check blood pressure & glucose levels", type: "vitals", icon: "🩸" },
      { time: "6:30 AM", activity: "30 min brisk walk (low-impact for hypertension)", type: "exercise", icon: "🚶" },
      { time: "7:30 AM", activity: "Breakfast: Oats + 2 eggs + fruit (low sugar)", type: "nutrition", icon: "🥗" },
      { time: "8:00 AM", activity: "Take Metformin 500mg with water", type: "medicine", icon: "💊" },
      { time: "8:15 AM", activity: "5 min meditation / deep breathing", type: "mental", icon: "🧠" },
    ],
    afternoon: [
      { time: "1:00 PM", activity: "Lunch: Brown rice + grilled chicken + veggies", type: "nutrition", icon: "🍱" },
      { time: "1:30 PM", activity: "Take Aspirin 75mg after lunch", type: "medicine", icon: "💊" },
      { time: "2:00 PM", activity: "Log glucose reading (2hrs post meal)", type: "vitals", icon: "📊" },
      { time: "3:00 PM", activity: "Healthy snack: Nuts or yogurt (avoid sweets)", type: "nutrition", icon: "🥜" },
      { time: "4:30 PM", activity: "20 min walk or cycling", type: "exercise", icon: "🚴" },
    ],
    evening: [
      { time: "7:00 PM", activity: "Dinner: Light — vegetables, lentils, small portion", type: "nutrition", icon: "🥦" },
      { time: "8:00 PM", activity: "Check vitals (BP, HR)", type: "vitals", icon: "❤️" },
      { time: "9:00 PM", activity: "Amlodipine 5mg + Atorvastatin 20mg", type: "medicine", icon: "💊" },
      { time: "9:30 PM", activity: "15 min reading / screen-free time", type: "mental", icon: "📖" },
      { time: "10:00 PM", activity: "Sleep (8 hrs target — critical for BP control)", type: "sleep", icon: "😴" },
    ],
  };

  const typeColors = { exercise: "#D1FAE5", nutrition: "#FEF3C7", medicine: "#FEE2E2", vitals: "#DBEAFE", mental: "#EDE9FE", sleep: "#E0F2FE" };
  const typeText = { exercise: "#065F46", nutrition: "#92400E", medicine: "#991B1B", vitals: "#1E40AF", mental: "#5B21B6", sleep: "#0369A1" };

  const Section = ({ title, icon, items }) => (
    <Card style={{ marginBottom: 20 }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>{icon} {title}</h3>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0", borderBottom: i < items.length - 1 ? `1px solid ${COLORS.gray100}` : "none" }}>
          <div style={{ width: 70, fontSize: 11, fontWeight: 800, color: COLORS.primary, flexShrink: 0 }}>{item.time}</div>
          <div style={{ fontSize: 18 }}>{item.icon}</div>
          <div style={{ flex: 1, fontSize: 13, color: COLORS.gray800 }}>{item.activity}</div>
          <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: typeColors[item.type], color: typeText[item.type], textTransform: "capitalize" }}>{item.type}</span>
        </div>
      ))}
    </Card>
  );

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: 0 }}>📋 Personalized Health Schedule</h1>
        <p style={{ color: COLORS.gray400, margin: "6px 0 0", fontSize: 14 }}>Tailored for: <strong>Hypertension + Type 2 Diabetes</strong></p>
      </div>

      <div style={{ background: `linear-gradient(135deg, ${COLORS.primaryLight}, #fff)`, border: `1px solid ${COLORS.primary}33`, borderRadius: 14, padding: 16, marginBottom: 24 }}>
        <strong style={{ color: COLORS.primary }}>🤖 AI-Generated Schedule Based On:</strong>
        <span style={{ color: COLORS.gray700, fontSize: 13, marginLeft: 6 }}>Age 45, Male, Hypertension (BP: 138/88), Type 2 Diabetes (Glucose: 142), BMI: 26.4</span>
      </div>

      <Section title="Morning Routine" icon="🌅" items={schedule.morning} />
      <Section title="Afternoon Routine" icon="☀️" items={schedule.afternoon} />
      <Section title="Evening Routine" icon="🌙" items={schedule.evening} />

      <Card>
        <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>⚠️ Dietary Restrictions & Tips</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: "#FEE2E2", borderRadius: 10, padding: 14 }}>
            <div style={{ fontWeight: 800, color: "#991B1B", marginBottom: 8 }}>❌ Avoid</div>
            {["Salt/Sodium excess", "Sugary drinks & sweets", "Fried/processed foods", "Alcohol & smoking", "High-fat red meat"].map((x, i) => <div key={i} style={{ fontSize: 13, color: "#7F1D1D", marginBottom: 4 }}>• {x}</div>)}
          </div>
          <div style={{ background: "#D1FAE5", borderRadius: 10, padding: 14 }}>
            <div style={{ fontWeight: 800, color: "#065F46", marginBottom: 8 }}>✅ Recommended</div>
            {["Whole grains & fiber", "Leafy greens & veggies", "Low-fat dairy", "Lean proteins (chicken, fish)", "8+ glasses of water daily"].map((x, i) => <div key={i} style={{ fontSize: 13, color: "#064E3B", marginBottom: 4 }}>• {x}</div>)}
          </div>
        </div>
      </Card>
    </div>
  );
};

const AppointmentsView = () => {
  const [view, setView] = useState("upcoming");
  const [showBook, setShowBook] = useState(false);
  const [selDoc, setSelDoc] = useState("");
  const [selDate, setSelDate] = useState("");
  const [selType, setSelType] = useState("Online");
  const [booked, setBooked] = useState(false);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: 0 }}>📅 Appointments</h1>
        <Button onClick={() => setShowBook(true)}>+ Book Appointment</Button>
      </div>

      {showBook && (
        <Card style={{ marginBottom: 20, border: `2px solid ${COLORS.primary}33`, background: COLORS.primaryLight }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>📋 Book New Appointment</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: COLORS.gray600, marginBottom: 6 }}>Select Doctor</label>
              <select value={selDoc} onChange={e => setSelDoc(e.target.value)} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `2px solid ${COLORS.gray200}`, fontSize: 14, fontFamily: "inherit" }}>
                <option value="">Choose doctor...</option>
                {MOCK_DOCTORS.map(d => <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>)}
              </select>
            </div>
            <Input label="Preferred Date" value={selDate} onChange={setSelDate} type="date" />
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: COLORS.gray600, marginBottom: 6 }}>Consultation Type</label>
              <select value={selType} onChange={e => setSelType(e.target.value)} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `2px solid ${COLORS.gray200}`, fontSize: 14, fontFamily: "inherit" }}>
                <option>Online</option>
                <option>Offline</option>
                <option>Chat</option>
              </select>
            </div>
          </div>
          {booked && <div style={{ background: "#D1FAE5", color: "#065F46", padding: "10px 14px", borderRadius: 10, marginBottom: 12, fontSize: 13, fontWeight: 600 }}>✅ Appointment booked successfully! You'll receive a confirmation SMS.</div>}
          <div style={{ display: "flex", gap: 10 }}>
            <Button onClick={() => { setBooked(true); setTimeout(() => { setBooked(false); setShowBook(false); }, 3000); }}>Confirm Booking</Button>
            <Button variant="outline" onClick={() => setShowBook(false)}>Cancel</Button>
          </div>
        </Card>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["upcoming", "past"].map(v => (
          <button key={v} onClick={() => setView(v)} style={{ padding: "8px 20px", borderRadius: 10, border: `2px solid ${view === v ? COLORS.primary : COLORS.gray200}`, background: view === v ? COLORS.primary : "transparent", color: view === v ? "#fff" : COLORS.gray600, fontWeight: 700, cursor: "pointer", fontSize: 13, fontFamily: "inherit", textTransform: "capitalize" }}>{v}</button>
        ))}
      </div>

      {MOCK_APPOINTMENTS.map((a, i) => (
        <Card key={i} style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Avatar initials={a.doctor.split(" ").slice(-2).map(x => x[0]).join("")} size={44} />
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.gray800 }}>{a.doctor}</div>
                <div style={{ fontSize: 13, color: COLORS.gray600 }}>{a.date} • {a.time}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  <Badge color={a.type === "Online" ? "blue" : "purple"}>{a.type}</Badge>
                  <Badge color={a.status === "Confirmed" ? "green" : "yellow"}>{a.status}</Badge>
                </div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: COLORS.primary }}>PKR {a.fee.toLocaleString()}</div>
              {a.type === "Online" && <Button size="sm" style={{ marginTop: 8 }}>📹 Join</Button>}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

const DoctorDiscovery = () => {
  const [search, setSearch] = useState("");
  const [spec, setSpec] = useState("All");
  const specialties = ["All", "Cardiologist", "Endocrinologist", "General Physician", "Neurologist"];

  const filtered = MOCK_DOCTORS.filter(d =>
    (spec === "All" || d.specialty === spec) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>👨‍⚕️ Find Doctors</h1>
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <div style={{ flex: 1 }}>
          <Input value={search} onChange={setSearch} placeholder="Search by name, specialty..." style={{ marginBottom: 0 }} />
        </div>
        <select value={spec} onChange={e => setSpec(e.target.value)} style={{ padding: "10px 14px", borderRadius: 10, border: `2px solid ${COLORS.gray200}`, fontSize: 14, fontFamily: "inherit" }}>
          {specialties.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {filtered.map(doc => (
          <Card key={doc.id}>
            <div style={{ display: "flex", gap: 14, marginBottom: 12 }}>
              <Avatar initials={doc.avatar} size={52} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: COLORS.gray800 }}>{doc.name}</div>
                <div style={{ fontSize: 13, color: COLORS.primary, fontWeight: 600 }}>{doc.specialty}</div>
                <div style={{ fontSize: 12, color: COLORS.gray400 }}>{doc.hospital}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <Badge color={doc.available ? "green" : "gray"}>{doc.available ? "Available" : "Unavailable"}</Badge>
                  <span style={{ fontSize: 12, color: COLORS.gray600 }}>⭐ {doc.rating} • {doc.exp}</span>
                </div>
              </div>
            </div>
            <div style={{ borderTop: `1px solid ${COLORS.gray100}`, paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.primary }}>PKR {doc.fee.toLocaleString()}/visit</div>
              <div style={{ display: "flex", gap: 8 }}>
                <Button size="sm" variant="outline" disabled={!doc.available}>💬 Chat</Button>
                <Button size="sm" disabled={!doc.available}>📅 Book</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const MedicineReminders = () => {
  const [medicines, setMedicines] = useState(MOCK_MEDICINES);
  const mark = (i) => setMedicines(prev => prev.map((m, j) => j === i ? { ...m, status: "taken" } : m));

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>💊 Medicine Reminders</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <StatCard icon="✅" label="Taken Today" value={medicines.filter(m => m.status === "taken").length} sub={`of ${medicines.length} total`} color={COLORS.success} />
        <StatCard icon="⏰" label="Pending Today" value={medicines.filter(m => m.status === "pending").length} sub="medicines remaining" color={COLORS.warning} />
      </div>
      {medicines.map((m, i) => (
        <Card key={i} style={{ marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 32 }}>{m.status === "taken" ? "✅" : "💊"}</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.gray800 }}>{m.name}</div>
              <div style={{ fontSize: 13, color: COLORS.gray600 }}>{m.frequency} • {m.time}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Badge color={m.status === "taken" ? "green" : "yellow"}>{m.status}</Badge>
            {m.status === "pending" && <Button size="sm" onClick={() => mark(i)}>Mark Taken</Button>}
          </div>
        </Card>
      ))}
    </div>
  );
};

const MedicalRecords = () => {
  const records = [
    { name: "CBC Blood Test", date: "2025-02-15", type: "Lab Report", doctor: "Dr. Bilal Rashid", icon: "🧪" },
    { name: "Chest X-Ray", date: "2025-01-20", type: "Radiology", doctor: "Dr. Fatima Noor", icon: "🩻" },
    { name: "Prescription #2456", date: "2025-02-10", type: "Prescription", doctor: "Dr. Fatima Noor", icon: "📋" },
    { name: "ECG Report", date: "2025-02-05", type: "Cardiology", doctor: "Dr. Fatima Noor", icon: "📈" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: 0 }}>📁 Medical Records</h1>
        <Button>📤 Upload Record</Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {["Lab Reports", "Prescriptions", "X-Rays", "Diagnoses"].map((c, i) => (
          <Card key={i} style={{ textAlign: "center", cursor: "pointer" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{["🧪", "📋", "🩻", "🩺"][i]}</div>
            <div style={{ fontWeight: 800, fontSize: 14, color: COLORS.gray800 }}>{c}</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: COLORS.primary, marginTop: 4 }}>{[3, 5, 2, 4][i]}</div>
          </Card>
        ))}
      </div>
      {records.map((r, i) => (
        <Card key={i} style={{ marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 32 }}>{r.icon}</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.gray800 }}>{r.name}</div>
              <div style={{ fontSize: 13, color: COLORS.gray600 }}>{r.date} • {r.doctor}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Badge color="blue">{r.type}</Badge>
            <Button size="sm" variant="outline">👁️ View</Button>
            <Button size="sm" variant="ghost">⬇️</Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

const AIHealthAssistant = ({ patient }) => {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [chat, setChat] = useState([
    { role: "ai", msg: "Hello! I'm your AI Health Assistant 🤖 I can help analyze symptoms, provide health insights, and suggest lifestyle improvements. Please note: I am NOT a substitute for professional medical advice. How can I help you today?" }
  ]);
  const [userMsg, setUserMsg] = useState("");

  const analyze = () => {
    setLoading(true);
    setTimeout(() => {
      const key = Object.keys(SYMPTOMS_DB).find(k => symptoms.toLowerCase().includes(k));
      if (key) {
        setResult({ ...SYMPTOMS_DB[key], symptom: key });
      } else {
        setResult({ conditions: ["Inconclusive — please consult a doctor"], severity: "unknown", advice: "I couldn't identify specific symptoms. Please describe in more detail or consult a physician." });
      }
      setLoading(false);
    }, 1500);
  };

  const sendChat = () => {
    if (!userMsg.trim()) return;
    const newChat = [...chat, { role: "user", msg: userMsg }];
    setChat(newChat);
    setUserMsg("");
    setTimeout(() => {
      const responses = [
        "Based on your profile (Hypertension + Diabetes), I recommend monitoring your blood pressure twice daily and keeping glucose logs. Your current readings suggest moderate control.",
        "Great question! For your conditions, a low-sodium DASH diet combined with 150 minutes of moderate exercise weekly is highly recommended.",
        "Your medication schedule looks consistent. Metformin is most effective when taken with meals to reduce GI side effects.",
        "I notice your recent BP readings are slightly elevated. Stress management techniques like deep breathing or yoga can help reduce systolic pressure by 5-10 mmHg.",
        "Remember: this is general health information. Always consult Dr. Fatima Noor for personalized medical advice. 🏥",
      ];
      setChat(prev => [...prev, { role: "ai", msg: responses[Math.floor(Math.random() * responses.length)] }]);
    }, 1000);
  };

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 8px" }}>🤖 AI Health Assistant</h1>
      <div style={{ background: "#FEF3C7", border: "1px solid #FCD34D", borderRadius: 10, padding: "10px 14px", marginBottom: 20, fontSize: 12, color: "#92400E" }}>
        ⚠️ <strong>Disclaimer:</strong> AI insights are for informational purposes only and are NOT medical diagnoses. Always consult a qualified healthcare provider.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Symptom Checker */}
        <Card>
          <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>🔍 Symptom Analyzer</h3>
          <textarea value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="Describe your symptoms (e.g., fever and headache for 2 days...)"
            style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: `2px solid ${COLORS.gray200}`, fontSize: 14, fontFamily: "inherit", resize: "vertical", minHeight: 80, boxSizing: "border-box", outline: "none", marginBottom: 12 }} />
          <Button onClick={analyze} disabled={loading || !symptoms.trim()} style={{ marginBottom: result ? 16 : 0 }}>
            {loading ? "⏳ Analyzing..." : "🔍 Analyze Symptoms"}
          </Button>
          {result && (
            <div style={{ marginTop: 16, background: result.severity === "high" ? "#FEE2E2" : result.severity === "moderate" ? "#FEF3C7" : "#D1FAE5", borderRadius: 12, padding: 16 }}>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 8, color: COLORS.gray800 }}>Possible Conditions:</div>
              {result.conditions.map((c, i) => <div key={i} style={{ fontSize: 14, marginBottom: 4 }}>• {c}</div>)}
              <div style={{ marginTop: 12, padding: "10px", background: "rgba(255,255,255,0.6)", borderRadius: 8, fontSize: 13 }}>
                <strong>Recommendation:</strong> {result.advice}
              </div>
              <div style={{ marginTop: 8 }}>
                <Badge color={result.severity === "high" ? "red" : result.severity === "moderate" ? "yellow" : "green"}>
                  {result.severity === "high" ? "⚠️ High Priority" : result.severity === "moderate" ? "⚡ Moderate" : "✅ Low Risk"}
                </Badge>
              </div>
            </div>
          )}
        </Card>

        {/* AI Chat */}
        <Card style={{ display: "flex", flexDirection: "column", height: 420 }}>
          <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>💬 AI Health Chat</h3>
          <div style={{ flex: 1, overflowY: "auto", marginBottom: 12, paddingRight: 4 }}>
            {chat.map((c, i) => (
              <div key={i} style={{ marginBottom: 12, display: "flex", justifyContent: c.role === "user" ? "flex-end" : "flex-start" }}>
                <div style={{ maxWidth: "85%", padding: "10px 14px", borderRadius: c.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: c.role === "user" ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})` : COLORS.gray50, color: c.role === "user" ? "#fff" : COLORS.gray800, fontSize: 13, lineHeight: 1.5 }}>
                  {c.role === "ai" && <span style={{ fontWeight: 800, marginRight: 4 }}>🤖</span>}
                  {c.msg}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input value={userMsg} onChange={e => setUserMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Ask about your health..."
              style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: `2px solid ${COLORS.gray200}`, fontSize: 13, fontFamily: "inherit", outline: "none" }} />
            <Button onClick={sendChat} size="sm">Send</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

const VaccinationTracker = () => (
  <div>
    <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>💉 Vaccination Tracker</h1>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
      <StatCard icon="✅" label="Completed" value="8" sub="vaccines" color={COLORS.success} />
      <StatCard icon="⏰" label="Due Soon" value="2" sub="in next 30 days" color={COLORS.warning} />
      <StatCard icon="📅" label="Upcoming" value="3" sub="scheduled" color={COLORS.info} />
    </div>
    {VACCINATIONS.map((v, i) => (
      <Card key={i} style={{ marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 32 }}>{v.status === "completed" ? "✅" : v.status === "due" ? "⚠️" : "📅"}</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.gray800 }}>{v.name}</div>
            <div style={{ fontSize: 13, color: COLORS.gray600 }}>Date: {v.dueDate}</div>
          </div>
        </div>
        <Badge color={v.status === "completed" ? "green" : v.status === "due" ? "red" : "blue"}>
          {v.status === "completed" ? "Completed" : v.status === "due" ? "Due Now" : "Upcoming"}
        </Badge>
      </Card>
    ))}
  </div>
);

// ──────────────────────────────────────────────
// DOCTOR DASHBOARD
// ──────────────────────────────────────────────
const DoctorDashboard = ({ onLogout }) => {
  const [tab, setTab] = useState("overview");
  const doctor = MOCK_DOCTORS[0];

  const tabs = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "patients", label: "My Patients", icon: "👥" },
    { id: "appointments", label: "Appointments", icon: "📅" },
    { id: "prescriptions", label: "Prescriptions", icon: "📋" },
    { id: "schedule", label: "Schedule", icon: "🗓️" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: COLORS.offWhite, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ width: 220, background: `linear-gradient(180deg, #1a0000 0%, ${COLORS.primaryDark} 100%)`, padding: "20px 0", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#fff" }}>🏥 Digital Hospital</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>Doctor Portal</div>
        </div>
        <div style={{ padding: "12px 12px", flex: 1 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: "none", background: tab === t.id ? "rgba(255,255,255,0.15)" : "transparent", color: tab === t.id ? "#fff" : "rgba(255,255,255,0.6)", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: tab === t.id ? 700 : 500, marginBottom: 2, textAlign: "left", fontFamily: "inherit" }}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>
        <div style={{ padding: "12px 12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <Avatar initials={doctor.avatar} size={36} />
            <div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{doctor.name}</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>{doctor.specialty}</div>
            </div>
          </div>
          <button onClick={onLogout} style={{ width: "100%", padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>← Log Out</button>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ padding: "28px 28px" }}>
          {tab === "overview" && (
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>Good Morning, {doctor.name} 👋</h1>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
                <StatCard icon="👥" label="Total Patients" value="234" sub="Active cases" color={COLORS.primary} />
                <StatCard icon="📅" label="Today's Appointments" value="8" sub="3 online, 5 offline" color={COLORS.info} />
                <StatCard icon="📋" label="Pending Follow-ups" value="12" sub="This week" color={COLORS.warning} />
                <StatCard icon="⭐" label="Rating" value="4.9/5" sub="Last 30 days" color={COLORS.success} />
              </div>
              <Card style={{ marginBottom: 20 }}>
                <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>📅 Today's Schedule</h3>
                {MOCK_APPOINTMENTS.slice(0, 3).map((a, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: i < 2 ? `1px solid ${COLORS.gray100}` : "none" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <Avatar initials={a.patient.split(" ").map(x => x[0]).join("")} size={40} color={COLORS.info} />
                      <div>
                        <div style={{ fontWeight: 700, color: COLORS.gray800 }}>{a.patient}</div>
                        <div style={{ fontSize: 12, color: COLORS.gray500 }}>{a.time} • {a.type}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <Badge color={a.status === "Confirmed" ? "green" : "yellow"}>{a.status}</Badge>
                      {a.type === "Online" && <Button size="sm">📹 Start</Button>}
                    </div>
                  </div>
                ))}
              </Card>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <Card>
                  <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>🔔 Alerts & Follow-ups</h3>
                  {[
                    { msg: "Ahmed Khan — BP elevated (145/92). Review needed.", type: "urgent" },
                    { msg: "Usman Ali — Follow-up due tomorrow.", type: "normal" },
                    { msg: "Sara Malik — Lab results received.", type: "info" },
                  ].map((a, i) => (
                    <div key={i} style={{ padding: "10px 12px", borderRadius: 10, marginBottom: 8, background: a.type === "urgent" ? "#FEE2E2" : a.type === "info" ? "#DBEAFE" : "#FEF3C7", fontSize: 13, color: a.type === "urgent" ? "#991B1B" : a.type === "info" ? "#1E40AF" : "#92400E" }}>
                      {a.msg}
                    </div>
                  ))}
                </Card>
                <Card>
                  <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 800, color: COLORS.gray800 }}>📊 Patient Stats</h3>
                  {[["Hypertension", 45], ["Diabetes", 32], ["Cardiac", 28], ["Other", 41]].map(([label, val], i) => (
                    <div key={i} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13, fontWeight: 600 }}>
                        <span style={{ color: COLORS.gray700 }}>{label}</span>
                        <span style={{ color: COLORS.gray600 }}>{val}</span>
                      </div>
                      <div style={{ height: 6, background: COLORS.gray100, borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: `${(val / 146) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.primaryDark})`, borderRadius: 3, transition: "width 1s" }} />
                      </div>
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          )}
          {tab === "patients" && (
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>👥 My Patients</h1>
              {MOCK_PATIENTS.map((p, i) => (
                <Card key={i} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <Avatar initials={p.avatar} size={48} color={COLORS.info} />
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.gray800 }}>{p.name}</div>
                        <div style={{ fontSize: 13, color: COLORS.gray600 }}>{p.age} yrs • {p.gender} • {p.blood}</div>
                        <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                          {p.conditions.map((c, j) => <Badge key={j} color="red">{c}</Badge>)}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 12, color: COLORS.gray400, marginBottom: 8 }}>Last visit: {p.lastVisit}</div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <Button size="sm" variant="outline">📋 Records</Button>
                        <Button size="sm">💬 Consult</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
          {tab === "prescriptions" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: 0 }}>📋 Digital Prescriptions</h1>
                <Button>+ New Prescription</Button>
              </div>
              {[
                { patient: "Ahmed Khan", date: "2025-02-10", medicines: ["Metformin 500mg BID", "Amlodipine 5mg OD", "Aspirin 75mg OD"], duration: "30 days", status: "Active" },
                { patient: "Usman Ali", date: "2025-02-05", medicines: ["Atorvastatin 20mg OD", "Clopidogrel 75mg OD"], duration: "60 days", status: "Active" },
              ].map((rx, i) => (
                <Card key={i} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 16, color: COLORS.gray800 }}>Rx — {rx.patient}</div>
                      <div style={{ fontSize: 12, color: COLORS.gray400 }}>{rx.date} • Duration: {rx.duration}</div>
                    </div>
                    <Badge color="green">{rx.status}</Badge>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {rx.medicines.map((m, j) => (
                      <div key={j} style={{ background: COLORS.gray50, padding: "6px 12px", borderRadius: 8, fontSize: 13, color: COLORS.gray700, border: `1px solid ${COLORS.gray200}` }}>💊 {m}</div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                    <Button size="sm" variant="outline">✏️ Edit</Button>
                    <Button size="sm" variant="ghost">📤 Share</Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
          {(tab === "appointments" || tab === "schedule") && (
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>📅 {tab === "appointments" ? "All Appointments" : "My Schedule"}</h1>
              {MOCK_APPOINTMENTS.map((a, i) => (
                <Card key={i} style={{ marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <Avatar initials={a.patient.split(" ").map(x => x[0]).join("")} size={44} color={COLORS.info} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.gray800 }}>{a.patient}</div>
                      <div style={{ fontSize: 13, color: COLORS.gray600 }}>{a.date} • {a.time}</div>
                      <Badge color={a.type === "Online" ? "blue" : "purple"}>{a.type}</Badge>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Badge color={a.status === "Confirmed" ? "green" : "yellow"}>{a.status}</Badge>
                    <Button size="sm">Start Session</Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────
// HOSPITAL DASHBOARD
// ──────────────────────────────────────────────
const HospitalDashboard = ({ onLogout }) => {
  const [tab, setTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "doctors", label: "Manage Doctors", icon: "👨‍⚕️" },
    { id: "appointments", label: "Patient Flow", icon: "🔄" },
    { id: "analytics", label: "Analytics", icon: "📊" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: COLORS.offWhite, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ width: 220, background: `linear-gradient(180deg, #1a0000 0%, ${COLORS.primaryDark} 100%)`, padding: "20px 0", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#fff" }}>🏥 Digital Hospital</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>Hospital Portal</div>
        </div>
        <div style={{ padding: "12px 12px", flex: 1 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: "none", background: tab === t.id ? "rgba(255,255,255,0.15)" : "transparent", color: tab === t.id ? "#fff" : "rgba(255,255,255,0.6)", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: tab === t.id ? 700 : 500, marginBottom: 2, textAlign: "left", fontFamily: "inherit" }}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>
        <div style={{ padding: "12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <button onClick={onLogout} style={{ width: "100%", padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>← Log Out</button>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: "28px 28px" }}>
        {tab === "overview" && (
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>🏨 Hospital Dashboard</h1>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
              <StatCard icon="👨‍⚕️" label="Active Doctors" value="24" sub="8 online now" color={COLORS.primary} />
              <StatCard icon="🏃" label="Today's Patients" value="156" sub="34 in queue" color={COLORS.info} />
              <StatCard icon="🛏️" label="Beds Available" value="42/80" sub="52% occupancy" color={COLORS.success} />
              <StatCard icon="💰" label="Today's Revenue" value="PKR 234K" sub="+12% vs yesterday" color={COLORS.warning} />
            </div>
            <Card style={{ marginBottom: 20 }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 800 }}>👨‍⚕️ Doctors On Duty Today</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {MOCK_DOCTORS.map(d => (
                  <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px", background: COLORS.gray50, borderRadius: 12 }}>
                    <Avatar initials={d.avatar} size={40} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.gray800 }}>{d.name}</div>
                      <div style={{ fontSize: 12, color: COLORS.gray500 }}>{d.specialty}</div>
                    </div>
                    <Badge color={d.available ? "green" : "gray"}>{d.available ? "Online" : "Off"}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
        {tab === "doctors" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: 0 }}>👨‍⚕️ Manage Doctors</h1>
              <Button>+ Add Doctor</Button>
            </div>
            {MOCK_DOCTORS.map(d => (
              <Card key={d.id} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <Avatar initials={d.avatar} size={48} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.gray800 }}>{d.name}</div>
                      <div style={{ fontSize: 13, color: COLORS.primary, fontWeight: 600 }}>{d.specialty}</div>
                      <div style={{ fontSize: 12, color: COLORS.gray400 }}>{d.education} • {d.exp}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ textAlign: "right", marginRight: 8 }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.gray800 }}>⭐ {d.rating}</div>
                      <div style={{ fontSize: 12, color: COLORS.gray500 }}>{d.patients} patients</div>
                    </div>
                    <Badge color={d.available ? "green" : "gray"}>{d.available ? "Active" : "Inactive"}</Badge>
                    <Button size="sm" variant="outline">✏️ Edit</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
        {(tab === "appointments" || tab === "analytics") && (
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: COLORS.gray800, margin: "0 0 20px" }}>
              {tab === "appointments" ? "🔄 Patient Flow" : "📊 Analytics"}
            </h1>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
              {tab === "analytics" ? (
                <>
                  <StatCard icon="📈" label="Monthly Revenue" value="PKR 4.2M" color={COLORS.success} />
                  <StatCard icon="👥" label="Total Patients" value="1,284" color={COLORS.primary} />
                  <StatCard icon="⭐" label="Avg Rating" value="4.8/5" color={COLORS.warning} />
                </>
              ) : (
                <>
                  <StatCard icon="⏳" label="In Queue" value="34" color={COLORS.warning} />
                  <StatCard icon="🏥" label="In Consultation" value="18" color={COLORS.primary} />
                  <StatCard icon="✅" label="Completed Today" value="104" color={COLORS.success} />
                </>
              )}
            </div>
            <Card>
              <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 800 }}>Recent Activity</h3>
              {MOCK_APPOINTMENTS.map((a, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: i < MOCK_APPOINTMENTS.length - 1 ? `1px solid ${COLORS.gray100}` : "none", fontSize: 14 }}>
                  <span style={{ color: COLORS.gray800, fontWeight: 600 }}>{a.patient}</span>
                  <span style={{ color: COLORS.gray600 }}>{a.doctor}</span>
                  <span style={{ color: COLORS.gray500 }}>{a.date} {a.time}</span>
                  <Badge color={a.status === "Confirmed" ? "green" : "yellow"}>{a.status}</Badge>
                </div>
              ))}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────
// ADMIN PANEL
// ──────────────────────────────────────────────
const AdminPanel = ({ onLogout }) => {
  const [tab, setTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Dashboard", icon: "📊" },
    { id: "users", label: "Users", icon: "👥" },
    { id: "doctors", label: "Doctors", icon: "👨‍⚕️" },
    { id: "hospitals", label: "Hospitals", icon: "🏨" },
    { id: "appointments", label: "Appointments", icon: "📅" },
    { id: "reports", label: "Reports", icon: "📈" },
    { id: "security", label: "Security", icon: "🔐" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  const allUsers = [
    { id: 1, name: "Ahmed Khan", role: "Patient", email: "ahmed@email.com", joined: "2024-11-15", status: "Active", lastLogin: "2025-03-01" },
    { id: 2, name: "Dr. Fatima Noor", role: "Doctor", email: "fatima@email.com", joined: "2024-09-01", status: "Active", lastLogin: "2025-03-03" },
    { id: 3, name: "Sara Malik", role: "Patient", email: "sara@email.com", joined: "2025-01-10", status: "Active", lastLogin: "2025-02-28" },
    { id: 4, name: "Shifa Hospital", role: "Hospital", email: "shifa@hospital.com", joined: "2024-08-01", status: "Active", lastLogin: "2025-03-02" },
    { id: 5, name: "Usman Ali", role: "Patient", email: "usman@email.com", joined: "2024-12-20", status: "Suspended", lastLogin: "2025-02-15" },
    { id: 6, name: "Dr. Bilal Rashid", role: "Doctor", email: "bilal@email.com", joined: "2024-10-05", status: "Active", lastLogin: "2025-03-03" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0D0D0D", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Admin Sidebar */}
      <div style={{ width: 240, background: "#1A1A1A", padding: "20px 0", display: "flex", flexDirection: "column", flexShrink: 0, borderRight: "1px solid #333" }}>
        <div style={{ padding: "0 20px 20px", borderBottom: "1px solid #333" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏥</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 900, color: "#fff" }}>Digital Hospital</div>
              <div style={{ fontSize: 10, color: "#DC2626", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Admin Control Panel</div>
            </div>
          </div>
        </div>
        <div style={{ padding: "12px 12px", flex: 1 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "none", background: tab === t.id ? `${COLORS.primary}22` : "transparent", color: tab === t.id ? COLORS.primary : "#888", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: tab === t.id ? 700 : 500, marginBottom: 2, textAlign: "left", fontFamily: "inherit", borderLeft: tab === t.id ? `3px solid ${COLORS.primary}` : "3px solid transparent" }}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>
        <div style={{ padding: "12px", borderTop: "1px solid #333" }}>
          <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 14 }}>A</div>
            <div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>Super Admin</div>
              <div style={{ color: "#DC2626", fontSize: 11, fontWeight: 600 }}>Full Access</div>
            </div>
          </div>
          <button onClick={onLogout} style={{ width: "100%", padding: "8px 14px", borderRadius: 8, border: "1px solid #333", background: "transparent", color: "#888", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>← Log Out</button>
        </div>
      </div>

      {/* Admin Content */}
      <div style={{ flex: 1, overflow: "auto", background: "#111" }}>
        {/* Admin Topbar */}
        <div style={{ background: "#1A1A1A", borderBottom: "1px solid #333", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 18 }}>{tabs.find(t => t.id === tab)?.icon} {tabs.find(t => t.id === tab)?.label}</div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981", boxShadow: "0 0 6px #10B981" }} />
            <span style={{ color: "#888", fontSize: 13 }}>System Online</span>
            <div style={{ background: "#DC262622", color: "#DC2626", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>🔐 Admin</div>
          </div>
        </div>

        <div style={{ padding: "28px 28px" }}>
          {tab === "overview" && (
            <div>
              {/* KPI Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
                {[
                  { icon: "👥", label: "Total Users", value: "4,284", sub: "+128 this week", color: "#3B82F6" },
                  { icon: "👨‍⚕️", label: "Active Doctors", value: "186", sub: "42 hospitals", color: "#10B981" },
                  { icon: "📅", label: "Appointments Today", value: "1,842", sub: "across all hospitals", color: "#DC2626" },
                  { icon: "💰", label: "Platform Revenue", value: "PKR 8.4M", sub: "this month", color: "#F59E0B" },
                ].map((s, i) => (
                  <div key={i} style={{ background: "#1A1A1A", borderRadius: 14, padding: 18, border: "1px solid #333" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
                      <div>
                        <div style={{ fontSize: 22, fontWeight: 900, color: "#fff" }}>{s.value}</div>
                        <div style={{ fontSize: 12, color: "#888" }}>{s.label}</div>
                        <div style={{ fontSize: 11, color: s.color }}>{s.sub}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent activity + System health */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                  <h3 style={{ color: "#fff", margin: "0 0 16px", fontSize: 15, fontWeight: 800 }}>🕐 Recent Registrations</h3>
                  {allUsers.slice(0, 5).map((u, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 4 ? "1px solid #2A2A2A" : "none" }}>
                      <div style={{ width: 34, height: 34, borderRadius: "50%", background: `${COLORS.primary}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: COLORS.primary, fontWeight: 800 }}>{u.name[0]}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{u.name}</div>
                        <div style={{ color: "#555", fontSize: 11 }}>{u.email}</div>
                      </div>
                      <div style={{ padding: "3px 8px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: u.role === "Doctor" ? "#3B82F622" : u.role === "Hospital" ? "#F59E0B22" : "#10B98122", color: u.role === "Doctor" ? "#3B82F6" : u.role === "Hospital" ? "#F59E0B" : "#10B981" }}>{u.role}</div>
                    </div>
                  ))}
                </div>

                <div style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                  <h3 style={{ color: "#fff", margin: "0 0 16px", fontSize: 15, fontWeight: 800 }}>⚙️ System Health</h3>
                  {[
                    { name: "API Uptime", value: 99.98, color: "#10B981" },
                    { name: "Database Load", value: 34, color: "#3B82F6" },
                    { name: "Storage Used", value: 67, color: "#F59E0B" },
                    { name: "CDN Performance", value: 95, color: "#10B981" },
                  ].map((m, i) => (
                    <div key={i} style={{ marginBottom: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ color: "#888", fontSize: 13 }}>{m.name}</span>
                        <span style={{ color: m.color, fontSize: 13, fontWeight: 700 }}>{m.value}%</span>
                      </div>
                      <div style={{ height: 6, background: "#2A2A2A", borderRadius: 3 }}>
                        <div style={{ width: `${m.value}%`, height: "100%", background: m.color, borderRadius: 3 }} />
                      </div>
                    </div>
                  ))}
                  <div style={{ marginTop: 16, padding: "10px 14px", background: "#10B98111", borderRadius: 10, color: "#10B981", fontSize: 13, fontWeight: 700 }}>✅ All systems operational</div>
                </div>
              </div>
            </div>
          )}

          {tab === "users" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  {["All", "Patient", "Doctor", "Hospital"].map(f => (
                    <button key={f} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #333", background: "#1A1A1A", color: "#888", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>{f}</button>
                  ))}
                </div>
                <input placeholder="Search users..." style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #333", background: "#1A1A1A", color: "#fff", fontSize: 13, outline: "none", fontFamily: "inherit", width: 200 }} />
              </div>

              <div style={{ background: "#1A1A1A", borderRadius: 14, border: "1px solid #333", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: "#222" }}>
                      {["User", "Role", "Email", "Joined", "Last Login", "Status", "Actions"].map(h => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: "#888", fontWeight: 700, fontSize: 12, borderBottom: "1px solid #333" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((u, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid #222" }}>
                        <td style={{ padding: "12px 16px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${COLORS.primary}33`, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.primary, fontWeight: 800, fontSize: 13 }}>{u.name[0]}</div>
                            <span style={{ color: "#fff", fontWeight: 600 }}>{u.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{ padding: "3px 8px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: u.role === "Doctor" ? "#3B82F622" : u.role === "Hospital" ? "#F59E0B22" : "#10B98122", color: u.role === "Doctor" ? "#3B82F6" : u.role === "Hospital" ? "#F59E0B" : "#10B981" }}>{u.role}</span>
                        </td>
                        <td style={{ padding: "12px 16px", color: "#888" }}>{u.email}</td>
                        <td style={{ padding: "12px 16px", color: "#666" }}>{u.joined}</td>
                        <td style={{ padding: "12px 16px", color: "#666" }}>{u.lastLogin}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{ padding: "3px 8px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: u.status === "Active" ? "#10B98122" : "#DC262622", color: u.status === "Active" ? "#10B981" : "#DC2626" }}>{u.status}</span>
                        </td>
                        <td style={{ padding: "12px 16px" }}>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid #333", background: "transparent", color: "#888", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>Edit</button>
                            <button style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid #DC262633", background: "#DC262611", color: "#DC2626", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>{u.status === "Active" ? "Suspend" : "Restore"}</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "security" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                  <h3 style={{ color: "#fff", margin: "0 0 16px", fontSize: 15, fontWeight: 800 }}>🔐 Security Overview</h3>
                  {[
                    { label: "Data Encryption", status: "AES-256 Active", ok: true },
                    { label: "SSL/TLS", status: "TLS 1.3 Enforced", ok: true },
                    { label: "2FA Enforcement", status: "Enabled for Admins", ok: true },
                    { label: "HIPAA Compliance", status: "Compliant", ok: true },
                    { label: "GDPR Ready", status: "Active", ok: true },
                    { label: "Audit Logging", status: "All events logged", ok: true },
                  ].map((s, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 5 ? "1px solid #2A2A2A" : "none" }}>
                      <span style={{ color: "#888", fontSize: 13 }}>{s.label}</span>
                      <span style={{ color: s.ok ? "#10B981" : "#DC2626", fontSize: 13, fontWeight: 700 }}>✓ {s.status}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                  <h3 style={{ color: "#fff", margin: "0 0 16px", fontSize: 15, fontWeight: 800 }}>🕐 Audit Log</h3>
                  {[
                    { action: "Admin login", user: "admin@digitalhospital.pk", time: "03:00 PM", type: "auth" },
                    { action: "User suspended", user: "usman@email.com", time: "02:45 PM", type: "action" },
                    { action: "Doctor verified", user: "bilal@email.com", time: "01:30 PM", type: "action" },
                    { action: "System backup", user: "Automated", time: "12:00 PM", type: "system" },
                    { action: "Failed login attempt", user: "unknown@ip.com", time: "11:22 AM", type: "alert" },
                  ].map((log, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < 4 ? "1px solid #2A2A2A" : "none" }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: log.type === "alert" ? "#DC2626" : log.type === "auth" ? "#3B82F6" : log.type === "system" ? "#F59E0B" : "#10B981", marginTop: 5, flexShrink: 0 }} />
                      <div>
                        <div style={{ color: "#ddd", fontSize: 13, fontWeight: 600 }}>{log.action}</div>
                        <div style={{ color: "#555", fontSize: 11 }}>{log.user} • {log.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "reports" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
                <div style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                  <div style={{ color: "#888", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Monthly Revenue</div>
                  <div style={{ color: "#fff", fontSize: 28, fontWeight: 900 }}>PKR 8.4M</div>
                  <div style={{ color: "#10B981", fontSize: 13 }}>↑ +18% vs last month</div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 40, marginTop: 12 }}>
                    {[60, 75, 55, 90, 70, 85, 100].map((v, i) => (
                      <div key={i} style={{ flex: 1, background: i === 6 ? "#DC2626" : "#DC262633", borderRadius: "2px 2px 0 0", height: `${v}%` }} />
                    ))}
                  </div>
                </div>
                <div style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                  <div style={{ color: "#888", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>User Growth</div>
                  <div style={{ color: "#fff", fontSize: 28, fontWeight: 900 }}>4,284</div>
                  <div style={{ color: "#3B82F6", fontSize: 13 }}>↑ +128 new this week</div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 40, marginTop: 12 }}>
                    {[40, 55, 65, 70, 80, 88, 100].map((v, i) => (
                      <div key={i} style={{ flex: 1, background: i === 6 ? "#3B82F6" : "#3B82F633", borderRadius: "2px 2px 0 0", height: `${v}%` }} />
                    ))}
                  </div>
                </div>
                <div style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                  <div style={{ color: "#888", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Consultations</div>
                  <div style={{ color: "#fff", fontSize: 28, fontWeight: 900 }}>52,840</div>
                  <div style={{ color: "#F59E0B", fontSize: 13 }}>↑ +2,400 this month</div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 40, marginTop: 12 }}>
                    {[50, 60, 45, 75, 65, 80, 90].map((v, i) => (
                      <div key={i} style={{ flex: 1, background: i === 6 ? "#F59E0B" : "#F59E0B33", borderRadius: "2px 2px 0 0", height: `${v}%` }} />
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                <h3 style={{ color: "#fff", margin: "0 0 16px", fontSize: 15, fontWeight: 800 }}>📥 Download Reports</h3>
                {["Monthly Revenue Report", "User Analytics Report", "Doctor Performance Report", "Appointment Statistics", "Security Audit Report"].map((r, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < 4 ? "1px solid #2A2A2A" : "none" }}>
                    <span style={{ color: "#ddd", fontSize: 14 }}>📄 {r}</span>
                    <button style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #DC262633", background: "#DC262611", color: "#DC2626", cursor: "pointer", fontSize: 12, fontFamily: "inherit", fontWeight: 700 }}>⬇️ Export PDF</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {[
                  { title: "🌍 Language Settings", items: ["English (Default)", "اردو (Urdu)", "پښتو (Pashto)", "سنڌي (Sindhi)"] },
                  { title: "🔔 Notification Settings", items: ["Email Alerts: ON", "SMS Alerts: ON", "Push Notifications: ON", "Critical Alerts: Always ON"] },
                  { title: "🔐 Security Settings", items: ["Two-Factor Auth: Enabled", "Session Timeout: 30 mins", "IP Whitelist: Active", "Password Policy: Strong"] },
                  { title: "💊 Compliance", items: ["HIPAA Mode: Active", "GDPR Compliance: Active", "Data Retention: 7 years", "Consent Management: ON"] },
                ].map((section, i) => (
                  <div key={i} style={{ background: "#1A1A1A", borderRadius: 14, padding: 20, border: "1px solid #333" }}>
                    <h3 style={{ color: "#fff", margin: "0 0 14px", fontSize: 15, fontWeight: 800 }}>{section.title}</h3>
                    {section.items.map((item, j) => (
                      <div key={j} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: j < section.items.length - 1 ? "1px solid #2A2A2A" : "none" }}>
                        <span style={{ color: "#888", fontSize: 13 }}>{item.split(":")[0]}</span>
                        <span style={{ color: "#10B981", fontSize: 13, fontWeight: 700 }}>{item.split(":")[1] || "✓"}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {(tab === "doctors" || tab === "hospitals" || tab === "appointments") && (
            <div>
              <h2 style={{ color: "#fff", margin: "0 0 20px" }}>{tabs.find(t => t.id === tab)?.icon} {tabs.find(t => t.id === tab)?.label}</h2>
              {tab === "doctors" && MOCK_DOCTORS.map((d, i) => (
                <div key={i} style={{ background: "#1A1A1A", borderRadius: 12, padding: 16, marginBottom: 12, border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: `${COLORS.primary}33`, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.primary, fontWeight: 900, fontSize: 16 }}>{d.avatar}</div>
                    <div>
                      <div style={{ color: "#fff", fontWeight: 800 }}>{d.name}</div>
                      <div style={{ color: COLORS.primary, fontSize: 13 }}>{d.specialty} • {d.hospital}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ color: "#888", fontSize: 13 }}>⭐ {d.rating} • {d.patients} patients</span>
                    <span style={{ padding: "4px 10px", borderRadius: 20, background: d.available ? "#10B98122" : "#33333", color: d.available ? "#10B981" : "#888", fontSize: 12, fontWeight: 700 }}>{d.available ? "Verified" : "Pending"}</span>
                    <button style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #DC262633", background: "#DC262611", color: "#DC2626", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>Manage</button>
                  </div>
                </div>
              ))}
              {tab === "hospitals" && (
                <div style={{ background: "#1A1A1A", borderRadius: 12, padding: 20, border: "1px solid #333" }}>
                  <p style={{ color: "#888" }}>3 registered hospitals on the platform.</p>
                  {["Shifa International Hospital", "Aga Khan Hospital", "CMH Rawalpindi"].map((h, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: i < 2 ? "1px solid #2A2A2A" : "none" }}>
                      <span style={{ color: "#ddd", fontSize: 14 }}>🏨 {h}</span>
                      <span style={{ padding: "3px 10px", borderRadius: 20, background: "#10B98122", color: "#10B981", fontSize: 12, fontWeight: 700 }}>Active</span>
                    </div>
                  ))}
                </div>
              )}
              {tab === "appointments" && MOCK_APPOINTMENTS.map((a, i) => (
                <div key={i} style={{ background: "#1A1A1A", borderRadius: 12, padding: 16, marginBottom: 12, border: "1px solid #333", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: "#fff", fontWeight: 700 }}>{a.patient} → {a.doctor}</div>
                    <div style={{ color: "#888", fontSize: 13 }}>{a.date} • {a.time} • {a.type}</div>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ padding: "4px 10px", borderRadius: 20, background: a.status === "Confirmed" ? "#10B98122" : "#F59E0B22", color: a.status === "Confirmed" ? "#10B981" : "#F59E0B", fontSize: 12, fontWeight: 700 }}>{a.status}</span>
                    <span style={{ color: COLORS.primary, fontWeight: 700 }}>PKR {a.fee.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────
// MAIN APP
// ──────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  const handleLogin = (r) => { setRole(r); setLoggedIn(true); };
  const handleLogout = () => { setRole(null); setLoggedIn(false); };

  if (!loggedIn) return <LoginPage onLogin={handleLogin} />;
  if (role === "patient") return <PatientDashboard onLogout={handleLogout} />;
  if (role === "doctor") return <DoctorDashboard onLogout={handleLogout} />;
  if (role === "hospital") return <HospitalDashboard onLogout={handleLogout} />;
  if (role === "admin") return <AdminPanel onLogout={handleLogout} />;

  return <LoginPage onLogin={handleLogin} />;
}
