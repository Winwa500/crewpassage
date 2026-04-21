import { useState, useEffect, useRef } from "react";

const DEPARTMENTS = [
  { id: "food_beverage", label: "Food & Beverage", icon: "🍽️" },
  { id: "housekeeping", label: "Housekeeping & Laundry", icon: "🛏️" },
  { id: "entertainment", label: "Entertainment & Activities", icon: "🎭" },
  { id: "deck", label: "Deck & Engine", icon: "⚓" },
  { id: "spa", label: "Spa & Wellness", icon: "💆" },
  { id: "guest_services", label: "Guest Services", icon: "🛎️" },
  { id: "medical", label: "Medical", icon: "⚕️" },
  { id: "retail", label: "Retail & Photography", icon: "📸" },
];

const CRUISE_LINES = [
  {
    name: "Disney Cruise Line",
    logo: "🏰",
    color: "#003087",
    accent: "#C9A84C",
    roles: ["Youth Activities Counselor", "Entertainment Host", "Housekeeping Attendant", "Food & Beverage Server", "Spa Therapist"],
    applyUrl: "https://jobs.disneycareers.com/cruise-line",
    description: "Bring the magic to life at sea. Disney Cruise Line sails routes across the Caribbean, Bahamas, Europe & beyond.",
  },
  {
    name: "MSC Cruises",
    logo: "🚢",
    color: "#00205B",
    accent: "#E8B84B",
    roles: ["Laundry Attendant", "Kitchen Utility", "Steward/Stewardess", "Bar Waiter", "Deck Cadet"],
    applyUrl: "https://www.msccruises.com/en-gl/about-msc/msc-foundation/crew-employment.aspx",
    description: "One of the world's largest cruise lines, MSC sails to 200+ destinations across 6 continents.",
  },
  {
    name: "Royal Caribbean",
    logo: "👑",
    color: "#003595",
    accent: "#E31837",
    roles: ["Youth Staff", "Housekeeping Supervisor", "Cook", "Waiter", "Shore Excursion Staff"],
    applyUrl: "https://www.royalcaribbeangroup.com/careers/",
    description: "The world's largest cruise line with innovative ships and itineraries across the globe.",
  },
  {
    name: "Norwegian Cruise Line",
    logo: "🌊",
    color: "#002855",
    accent: "#C8102E",
    roles: ["Stateroom Attendant", "Bartender", "Youth Counselor", "Fitness Instructor", "Casino Dealer"],
    applyUrl: "https://www.ncl.com/careers",
    description: "Freestyle cruising pioneer with ships sailing to Alaska, Caribbean, Europe & more.",
  },
  {
    name: "Celebrity Cruises",
    logo: "⭐",
    color: "#1C1C1C",
    accent: "#D4AF37",
    roles: ["Butler", "Sommelier", "Laundry Supervisor", "AquaClass Attendant", "Culinary Team"],
    applyUrl: "https://www.celebritycruises.com/careers",
    description: "Award-winning modern luxury cruise line with a focus on elevated guest experiences.",
  },
  {
    name: "Carnival Cruise Line",
    logo: "🎉",
    color: "#E31837",
    accent: "#003595",
    roles: ["Fun Squad Member", "Cook", "Stateroom Steward", "Lido Attendant", "Purser"],
    applyUrl: "https://www.carnival.com/about-carnival/careers.aspx",
    description: "America's most popular cruise line — fun, colorful, and sailing to over 700 ports worldwide.",
  },
];

const TIPS = [
  { icon: "📋", title: "STCW Certification", body: "All cruise ship crew must complete STCW Basic Safety Training before boarding. Get certified before applying." },
  { icon: "🌍", title: "C1/D Seaman's Visa", body: "US-bound cruise workers need a C1/D transit visa. Your employer usually helps, but prepare documents early." },
  { icon: "💊", title: "Pre-Employment Medical", body: "A full medical examination (ENG1 or PEME) is mandatory. Ensure you are in good health before applying." },
  { icon: "📸", title: "Professional Photo", body: "Cruise lines require a recent passport-style photo with a white background. Dress smart and look professional." },
  { icon: "📝", title: "Tailor Your CV", body: "Match your CV keywords to the job description. Quantify achievements and highlight customer service skills." },
  { icon: "🗣️", title: "English Proficiency", body: "Most lines require an 80%+ Marlins English test score. Practice maritime vocabulary and guest communication." },
];

const STEPS = ["Personal Info", "Experience", "Documents", "Apply"];

const initialForm = {
  firstName: "", lastName: "", email: "", phone: "", location: "",
  nationality: "", passportNumber: "", passportExpiry: "",
  department: "", position: "", yearsExp: "", shipExp: "",
  currentEmployer: "", bio: "",
  hasSTCW: false, hasMedical: false, hasSeamanVisa: false, hasPassport: false,
  selectedLines: [],
  availableFrom: "",
};

export default function App() {
  const [view, setView] = useState("home"); // home | browse | apply | tips | tracker
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState([]);
  const [hoveredLine, setHoveredLine] = useState(null);
  const [filterDept, setFilterDept] = useState("all");
  const [toast, setToast] = useState(null);
  const canvasRef = useRef(null);

  // Animated wave background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let frame = 0;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        for (let x = 0; x <= canvas.width; x += 10) {
          const y = canvas.height * 0.6 +
            Math.sin((x / canvas.width) * Math.PI * 2 + frame * 0.015 + i * 1.2) * (20 + i * 12) +
            Math.sin((x / canvas.width) * Math.PI * 4 + frame * 0.02 + i) * 10;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();
        const alpha = [0.08, 0.06, 0.04][i];
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      }
      frame++;
      requestAnimationFrame(animate);
    };
    animate();
  }, [view]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const update = (field, val) => setForm(f => ({ ...f, [field]: val }));

  const handleSubmitApplication = () => {
    const app = {
      id: Date.now(),
      name: `${form.firstName} ${form.lastName}`,
      lines: form.selectedLines,
      position: form.position,
      date: new Date().toLocaleDateString("en-GB"),
      status: "Submitted",
    };
    setSubmitted(prev => [...prev, app]);
    showToast("✅ Applications submitted successfully!");
    setView("tracker");
    setStep(0);
    setForm(initialForm);
  };

  const filteredLines = filterDept === "all"
    ? CRUISE_LINES
    : CRUISE_LINES.filter(l =>
        l.roles.some(r => r.toLowerCase().includes(
          DEPARTMENTS.find(d => d.id === filterDept)?.label.split(" ")[0].toLowerCase() || ""
        ))
      );

  // ── NAV ──────────────────────────────────────────────────────────────────
  const Nav = () => (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(0,24,60,0.92)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(255,255,255,0.08)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", height: 60,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
           onClick={() => setView("home")}>
        <span style={{ fontSize: 24 }}>⚓</span>
        <span style={{ color: "#fff", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 18, letterSpacing: 1 }}>
          CREW<span style={{ color: "#4FC3F7" }}>PASSAGE</span>
        </span>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {[
          ["home", "🏠 Home"],
          ["browse", "🚢 Cruise Lines"],
          ["apply", "📝 Apply"],
          ["tips", "💡 Tips"],
          ["tracker", `📊 Tracker${submitted.length ? ` (${submitted.length})` : ""}`],
        ].map(([id, label]) => (
          <button key={id} onClick={() => setView(id)} style={{
            background: view === id ? "rgba(79,195,247,0.2)" : "transparent",
            border: view === id ? "1px solid rgba(79,195,247,0.4)" : "1px solid transparent",
            color: view === id ? "#4FC3F7" : "rgba(255,255,255,0.7)",
            padding: "6px 14px", borderRadius: 6, cursor: "pointer",
            fontSize: 13, fontFamily: "inherit", transition: "all 0.2s",
          }}>{label}</button>
        ))}
      </div>
    </nav>
  );

  // ── HOME ─────────────────────────────────────────────────────────────────
  const Home = () => (
    <div style={{ minHeight: "100vh", background: "linear-gradient(160deg, #00183C 0%, #002D6B 50%, #00183C 100%)", position: "relative", overflow: "hidden" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "80px 24px 40px", textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 16, animation: "float 3s ease-in-out infinite" }}>🚢</div>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 700, color: "#fff", margin: "0 0 12px", lineHeight: 1.1, letterSpacing: -1 }}>
          Your Career<br /><span style={{ color: "#4FC3F7" }}>Sets Sail Here</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 18, maxWidth: 520, margin: "0 0 40px", lineHeight: 1.6 }}>
          The all-in-one platform for cruise ship job seekers. Browse roles, build your profile, and apply to top cruise lines — all in one place.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={() => setView("apply")} style={{
            background: "#4FC3F7", color: "#00183C", border: "none",
            padding: "14px 32px", borderRadius: 8, fontSize: 16, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit", letterSpacing: 0.5,
          }}>Start Application →</button>
          <button onClick={() => setView("browse")} style={{
            background: "transparent", color: "#fff",
            border: "1px solid rgba(255,255,255,0.3)",
            padding: "14px 32px", borderRadius: 8, fontSize: 16,
            cursor: "pointer", fontFamily: "inherit",
          }}>Browse Cruise Lines</button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 40, marginTop: 64, flexWrap: "wrap", justifyContent: "center" }}>
          {[["6+", "Cruise Lines"], ["50+", "Job Roles"], ["200+", "Ports Worldwide"], ["∞", "Adventures"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 700, color: "#4FC3F7", fontFamily: "Georgia, serif" }}>{num}</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Quick dept grid */}
        <div style={{ marginTop: 64, width: "100%", maxWidth: 800 }}>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>Browse by Department</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 10 }}>
            {DEPARTMENTS.map(d => (
              <button key={d.id} onClick={() => { setFilterDept(d.id); setView("browse"); }} style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10, padding: "14px 10px", cursor: "pointer", color: "#fff",
                fontFamily: "inherit", transition: "all 0.2s", textAlign: "center",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(79,195,247,0.15)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}>
                <div style={{ fontSize: 24 }}>{d.icon}</div>
                <div style={{ fontSize: 12, marginTop: 6, opacity: 0.8 }}>{d.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }`}</style>
    </div>
  );

  // ── BROWSE ────────────────────────────────────────────────────────────────
  const Browse = () => (
    <div style={{ minHeight: "100vh", background: "#050F2A", paddingTop: 80 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
        <h2 style={{ color: "#fff", fontFamily: "Georgia, serif", fontSize: 32, marginBottom: 8 }}>Cruise Lines Hiring Now</h2>
        <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 32, fontSize: 14 }}>Click any card to view open roles and apply directly.</p>

        {/* Filter */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
          <button onClick={() => setFilterDept("all")} style={{
            background: filterDept === "all" ? "#4FC3F7" : "rgba(255,255,255,0.08)",
            color: filterDept === "all" ? "#00183C" : "#fff",
            border: "none", padding: "7px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13,
          }}>All Departments</button>
          {DEPARTMENTS.map(d => (
            <button key={d.id} onClick={() => setFilterDept(d.id)} style={{
              background: filterDept === d.id ? "#4FC3F7" : "rgba(255,255,255,0.08)",
              color: filterDept === d.id ? "#00183C" : "#fff",
              border: "none", padding: "7px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13,
            }}>{d.icon} {d.label}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
          {filteredLines.map(line => (
            <div key={line.name}
              onMouseEnter={() => setHoveredLine(line.name)}
              onMouseLeave={() => setHoveredLine(null)}
              style={{
                background: hoveredLine === line.name
                  ? `linear-gradient(135deg, ${line.color}33, rgba(255,255,255,0.06))`
                  : "rgba(255,255,255,0.04)",
                border: `1px solid ${hoveredLine === line.name ? line.accent + "66" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 16, padding: 24, cursor: "pointer",
                transition: "all 0.25s", transform: hoveredLine === line.name ? "translateY(-4px)" : "none",
                boxShadow: hoveredLine === line.name ? `0 20px 40px ${line.color}33` : "none",
              }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 12, fontSize: 28,
                  background: line.color, display: "flex", alignItems: "center", justifyContent: "center",
                  border: `2px solid ${line.accent}44`,
                }}>{line.logo}</div>
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{line.name}</div>
                  <div style={{ color: line.accent, fontSize: 12, marginTop: 2 }}>{line.roles.length} open roles</div>
                </div>
              </div>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{line.description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                {line.roles.map(r => (
                  <span key={r} style={{
                    background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)",
                    padding: "3px 10px", borderRadius: 12, fontSize: 11,
                  }}>{r}</span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => { setForm(f => ({ ...f, selectedLines: [line.name] })); setView("apply"); }}
                  style={{
                    background: line.accent, color: "#000", border: "none",
                    padding: "8px 16px", borderRadius: 6, cursor: "pointer",
                    fontSize: 13, fontWeight: 700, fontFamily: "inherit", flex: 1,
                  }}>Apply Now</button>
                <a href={line.applyUrl} target="_blank" rel="noreferrer" style={{
                  background: "rgba(255,255,255,0.08)", color: "#fff",
                  border: "1px solid rgba(255,255,255,0.15)",
                  padding: "8px 16px", borderRadius: 6, cursor: "pointer",
                  fontSize: 13, fontFamily: "inherit", textDecoration: "none",
                  display: "flex", alignItems: "center",
                }}>Official Site ↗</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ── APPLY ─────────────────────────────────────────────────────────────────
  const Apply = () => {
    const progress = ((step + 1) / STEPS.length) * 100;
    return (
      <div style={{ minHeight: "100vh", background: "#050F2A", paddingTop: 80 }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px" }}>
          <h2 style={{ color: "#fff", fontFamily: "Georgia, serif", fontSize: 28, marginBottom: 6 }}>Job Application</h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 32 }}>Complete all steps to submit your application to cruise lines.</p>

          {/* Progress bar */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              {STEPS.map((s, i) => (
                <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%", display: "flex",
                    alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700,
                    background: i <= step ? "#4FC3F7" : "rgba(255,255,255,0.1)",
                    color: i <= step ? "#00183C" : "rgba(255,255,255,0.4)",
                    border: `2px solid ${i <= step ? "#4FC3F7" : "rgba(255,255,255,0.15)"}`,
                    transition: "all 0.3s",
                  }}>{i < step ? "✓" : i + 1}</div>
                  <div style={{ color: i === step ? "#4FC3F7" : "rgba(255,255,255,0.4)", fontSize: 11, marginTop: 6 }}>{s}</div>
                </div>
              ))}
            </div>
            <div style={{ height: 3, background: "rgba(255,255,255,0.1)", borderRadius: 2 }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "#4FC3F7", borderRadius: 2, transition: "width 0.4s" }} />
            </div>
          </div>

          {/* Step cards */}
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "32px 28px" }}>

            {step === 0 && (
              <div>
                <h3 style={{ color: "#4FC3F7", fontFamily: "Georgia, serif", marginBottom: 24, fontSize: 20 }}>Personal Information</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    ["firstName", "First Name *", "text"],
                    ["lastName", "Last Name *", "text"],
                    ["email", "Email Address *", "email"],
                    ["phone", "Phone / WhatsApp *", "tel"],
                    ["location", "City, Country *", "text"],
                    ["nationality", "Nationality *", "text"],
                    ["passportNumber", "Passport Number", "text"],
                    ["passportExpiry", "Passport Expiry", "date"],
                    ["availableFrom", "Available From", "date"],
                  ].map(([field, label, type]) => (
                    <div key={field} style={{ gridColumn: field === "email" || field === "location" ? "1/-1" : "auto" }}>
                      <label style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, display: "block", marginBottom: 6 }}>{label}</label>
                      <input type={type} value={form[field]} onChange={e => update(field, e.target.value)}
                        style={{
                          width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
                          borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14,
                          fontFamily: "inherit", outline: "none", boxSizing: "border-box",
                        }} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h3 style={{ color: "#4FC3F7", fontFamily: "Georgia, serif", marginBottom: 24, fontSize: 20 }}>Experience & Position</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, display: "block", marginBottom: 6 }}>Department *</label>
                    <select value={form.department} onChange={e => update("department", e.target.value)}
                      style={{ width: "100%", background: "#0A1A3A", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none" }}>
                      <option value="">Select department</option>
                      {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.icon} {d.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, display: "block", marginBottom: 6 }}>Position Applying For *</label>
                    <input value={form.position} onChange={e => update("position", e.target.value)} placeholder="e.g. Laundry Attendant"
                      style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, display: "block", marginBottom: 6 }}>Years of Experience</label>
                    <select value={form.yearsExp} onChange={e => update("yearsExp", e.target.value)}
                      style={{ width: "100%", background: "#0A1A3A", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none" }}>
                      <option value="">Select</option>
                      {["0-1 years", "1-2 years", "2-5 years", "5-10 years", "10+ years"].map(y => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, display: "block", marginBottom: 6 }}>Previous Ship Experience</label>
                    <select value={form.shipExp} onChange={e => update("shipExp", e.target.value)}
                      style={{ width: "100%", background: "#0A1A3A", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none" }}>
                      <option value="">Select</option>
                      {["No ship experience", "1 contract", "2-3 contracts", "4-5 contracts", "5+ contracts"].map(y => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                  <div style={{ gridColumn: "1/-1" }}>
                    <label style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, display: "block", marginBottom: 6 }}>Current / Last Employer</label>
                    <input value={form.currentEmployer} onChange={e => update("currentEmployer", e.target.value)}
                      style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box" }} />
                  </div>
                  <div style={{ gridColumn: "1/-1" }}>
                    <label style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, display: "block", marginBottom: 6 }}>Personal Statement (3-4 sentences)</label>
                    <textarea value={form.bio} onChange={e => update("bio", e.target.value)} rows={4}
                      placeholder="Describe your passion for working at sea and your key strengths..."
                      style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 style={{ color: "#4FC3F7", fontFamily: "Georgia, serif", marginBottom: 8, fontSize: 20 }}>Documents Checklist</h3>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, marginBottom: 24 }}>Confirm which documents you currently hold. All are required before boarding.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    ["hasPassport", "✈️", "Valid Passport", "Must be valid for at least 6 months beyond contract end date"],
                    ["hasSTCW", "🛟", "STCW Basic Safety Training", "Mandatory for all cruise ship crew worldwide"],
                    ["hasMedical", "🏥", "Pre-Employment Medical (ENG1/PEME)", "Full medical fitness certificate required before joining"],
                    ["hasSeamanVisa", "🛂", "C1/D Seaman's Visa (if needed)", "Required for crew working on US-bound vessels"],
                  ].map(([field, icon, title, desc]) => (
                    <div key={field} onClick={() => update(field, !form[field])} style={{
                      display: "flex", alignItems: "center", gap: 16, padding: 16,
                      background: form[field] ? "rgba(79,195,247,0.1)" : "rgba(255,255,255,0.04)",
                      border: `1px solid ${form[field] ? "rgba(79,195,247,0.4)" : "rgba(255,255,255,0.1)"}`,
                      borderRadius: 10, cursor: "pointer", transition: "all 0.2s",
                    }}>
                      <div style={{ fontSize: 28 }}>{icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{title}</div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, marginTop: 2 }}>{desc}</div>
                      </div>
                      <div style={{
                        width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                        background: form[field] ? "#4FC3F7" : "transparent",
                        border: `2px solid ${form[field] ? "#4FC3F7" : "rgba(255,255,255,0.3)"}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#00183C", fontSize: 13, fontWeight: 700,
                      }}>{form[field] ? "✓" : ""}</div>
                    </div>
                  ))}
                </div>
                {!form.hasSTCW && (
                  <div style={{ marginTop: 20, padding: "12px 16px", background: "rgba(255,193,7,0.1)", border: "1px solid rgba(255,193,7,0.3)", borderRadius: 8 }}>
                    <div style={{ color: "#FFC107", fontSize: 13 }}>⚠️ <strong>STCW not yet obtained?</strong> You can still apply — many employers help arrange STCW before your contract starts.</div>
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 style={{ color: "#4FC3F7", fontFamily: "Georgia, serif", marginBottom: 8, fontSize: 20 }}>Select Cruise Lines</h3>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, marginBottom: 24 }}>Choose one or more cruise lines to apply to. We'll send your profile to each.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                  {CRUISE_LINES.map(line => (
                    <div key={line.name} onClick={() => {
                      const sel = form.selectedLines.includes(line.name)
                        ? form.selectedLines.filter(l => l !== line.name)
                        : [...form.selectedLines, line.name];
                      update("selectedLines", sel);
                    }} style={{
                      display: "flex", alignItems: "center", gap: 14, padding: "12px 16px",
                      background: form.selectedLines.includes(line.name) ? `${line.color}44` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${form.selectedLines.includes(line.name) ? line.accent + "88" : "rgba(255,255,255,0.1)"}`,
                      borderRadius: 10, cursor: "pointer", transition: "all 0.2s",
                    }}>
                      <div style={{ width: 38, height: 38, borderRadius: 8, background: line.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{line.logo}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{line.name}</div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12 }}>{line.roles.slice(0, 3).join(" • ")}</div>
                      </div>
                      <div style={{
                        width: 22, height: 22, borderRadius: 4, flexShrink: 0,
                        background: form.selectedLines.includes(line.name) ? line.accent : "transparent",
                        border: `2px solid ${form.selectedLines.includes(line.name) ? line.accent : "rgba(255,255,255,0.3)"}`,
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#000",
                      }}>{form.selectedLines.includes(line.name) ? "✓" : ""}</div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                {form.selectedLines.length > 0 && (
                  <div style={{ padding: "16px 20px", background: "rgba(79,195,247,0.08)", border: "1px solid rgba(79,195,247,0.2)", borderRadius: 10, marginBottom: 20 }}>
                    <div style={{ color: "#4FC3F7", fontWeight: 700, marginBottom: 8 }}>Application Summary</div>
                    <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, lineHeight: 1.8 }}>
                      <div>👤 {form.firstName} {form.lastName}</div>
                      <div>💼 {form.position || "Position not specified"}</div>
                      <div>🚢 Applying to: {form.selectedLines.join(", ")}</div>
                      <div>📅 Available from: {form.availableFrom || "ASAP"}</div>
                    </div>
                  </div>
                )}

                <button
                  disabled={form.selectedLines.length === 0 || !form.firstName || !form.email}
                  onClick={handleSubmitApplication}
                  style={{
                    width: "100%", background: form.selectedLines.length > 0 ? "#4FC3F7" : "rgba(255,255,255,0.1)",
                    color: form.selectedLines.length > 0 ? "#00183C" : "rgba(255,255,255,0.3)",
                    border: "none", padding: "14px", borderRadius: 8, fontSize: 16, fontWeight: 700,
                    cursor: form.selectedLines.length > 0 ? "pointer" : "not-allowed", fontFamily: "inherit",
                  }}>
                  🚀 Submit Application{form.selectedLines.length > 0 ? ` to ${form.selectedLines.length} Cruise Line${form.selectedLines.length > 1 ? "s" : ""}` : ""}
                </button>
              </div>
            )}
          </div>

          {/* Nav buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
            <button onClick={() => step > 0 ? setStep(s => s - 1) : setView("home")} style={{
              background: "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)",
              padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontSize: 14,
            }}>← Back</button>
            {step < STEPS.length - 1 && (
              <button onClick={() => setStep(s => s + 1)} style={{
                background: "#4FC3F7", color: "#00183C", border: "none",
                padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 700,
              }}>Continue →</button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ── TIPS ──────────────────────────────────────────────────────────────────
  const Tips = () => (
    <div style={{ minHeight: "100vh", background: "#050F2A", paddingTop: 80 }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
        <h2 style={{ color: "#fff", fontFamily: "Georgia, serif", fontSize: 32, marginBottom: 8 }}>Crew Career Tips</h2>
        <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 40, fontSize: 14 }}>Everything you need to know before applying to a cruise ship job.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20, marginBottom: 48 }}>
          {TIPS.map(tip => (
            <div key={tip.title} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14, padding: 24,
            }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{tip.icon}</div>
              <div style={{ color: "#4FC3F7", fontWeight: 700, marginBottom: 8, fontSize: 15 }}>{tip.title}</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, lineHeight: 1.7 }}>{tip.body}</div>
            </div>
          ))}
        </div>

        {/* Interview prep */}
        <div style={{ background: "rgba(79,195,247,0.06)", border: "1px solid rgba(79,195,247,0.2)", borderRadius: 16, padding: 28 }}>
          <h3 style={{ color: "#4FC3F7", fontFamily: "Georgia, serif", fontSize: 22, marginBottom: 16 }}>Common Interview Questions</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              "Why do you want to work on a cruise ship?",
              "How do you handle working in a small, confined space for months?",
              "Describe a time you handled a difficult guest complaint.",
              "Are you comfortable sharing a cabin with crew from different cultures?",
              "What would you do in a shipboard emergency?",
              "How do you manage long working hours and limited personal time?",
              "What do you know about the STCW regulations?",
            ].map((q, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "12px 16px", background: "rgba(255,255,255,0.04)", borderRadius: 8 }}>
                <span style={{ color: "#4FC3F7", fontWeight: 700, flexShrink: 0 }}>Q{i + 1}.</span>
                <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 14 }}>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ── TRACKER ───────────────────────────────────────────────────────────────
  const Tracker = () => (
    <div style={{ minHeight: "100vh", background: "#050F2A", paddingTop: 80 }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px" }}>
        <h2 style={{ color: "#fff", fontFamily: "Georgia, serif", fontSize: 32, marginBottom: 8 }}>Application Tracker</h2>
        <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 32, fontSize: 14 }}>Track the status of your submitted applications.</p>
        {submitted.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>📭</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, marginBottom: 24 }}>No applications submitted yet.</div>
            <button onClick={() => setView("apply")} style={{
              background: "#4FC3F7", color: "#00183C", border: "none",
              padding: "12px 28px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontSize: 15, fontWeight: 700,
            }}>Start Your First Application →</button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {submitted.map(app => (
              <div key={app.id} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12, padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
              }}>
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>{app.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 4 }}>
                    {app.position} • {app.lines.join(", ")}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 4 }}>Submitted {app.date}</div>
                </div>
                <div style={{
                  background: "rgba(79,195,247,0.15)", color: "#4FC3F7",
                  padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600,
                  border: "1px solid rgba(79,195,247,0.3)",
                }}>{app.status}</div>
              </div>
            ))}
            <button onClick={() => setView("apply")} style={{
              background: "transparent", color: "#4FC3F7", border: "1px solid rgba(79,195,247,0.3)",
              padding: "12px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontSize: 14, marginTop: 8,
            }}>+ Submit Another Application</button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "'Georgia', serif", minHeight: "100vh" }}>
      <Nav />
      {view === "home" && <Home />}
      {view === "browse" && <Browse />}
      {view === "apply" && <Apply />}
      {view === "tips" && <Tips />}
      {view === "tracker" && <Tracker />}

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          background: "#1A3A5C", border: "1px solid rgba(79,195,247,0.4)",
          color: "#fff", padding: "12px 24px", borderRadius: 10,
          fontSize: 14, fontFamily: "inherit", zIndex: 999,
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}>{toast}</div>
      )}
    </div>
  );
}
