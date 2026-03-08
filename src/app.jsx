import { useState, useEffect } from "react";

const PASSWORD = "Bahc#3q1";
const STORAGE_KEY = "lyman-cd3-tasks";

const TARGET_PUBLICS = [
  "Signature Gatherers","Media","Likely Voters in CD3","State Delegates","Donors",
];
const OBJECTIVES = {
  "Signature Gatherers": ["Collect 10,000 signatures by March 31"],
  "Media": [
    "Favorable coverage in key outlets by state convention (April 25)",
    "Favorable coverage in key outlets by primary day (June 23)",
  ],
  "Likely Voters in CD3": ["Reach likely voters with Phil's message by election day"],
  "State Delegates": ["Reach all delegates in CD3 before April 25 state convention"],
  "Donors": [
    "Raise funds by primary date",
    "Launch updated website by March 9",
    "Establish compliance framework by March 15",
  ],
};
const OWNERS = ["Phil","Sophie","Goud","Alex","Rebecca","Sophie, Goud","Phil, Alex","Goud, Alex","Goud, Phil","Sophie, Alex, Goud, Phil"];
const PRIORITIES = ["🔴 High","🟠 Medium","🟡 Low"];
const STATUSES = ["⬜ Not Started","🔄 In Progress","✅ Done","⏸️ On Hold"];
const TP_COLORS = {
  "Signature Gatherers":  { bg: "#7B241C", light: "#FADBD8" },
  "Media":                { bg: "#1A5276", light: "#D6EAF8" },
  "Likely Voters in CD3": { bg: "#0B5345", light: "#D5F5E3" },
  "State Delegates":      { bg: "#4A235A", light: "#E8DAEF" },
  "Donors":               { bg: "#784212", light: "#FDEBD0" },
};
const INITIAL_TASKS = [
  { id: 1, targetPublic: "Signature Gatherers", objective: "Collect 10,000 signatures by March 31", task: "Call and recruit signature captains throughout the state", priority: "🔴 High", owner: "Sophie, Goud", deadline: "", status: "⬜ Not Started", notes: "Discuss at team meeting" },
  { id: 2, targetPublic: "Signature Gatherers", objective: "Collect 10,000 signatures by March 31", task: "Contact Davis County Clerk about poll watching signature verification", priority: "🔴 High", owner: "Goud", deadline: "2026-03-09", status: "⬜ Not Started", notes: "" },
  { id: 3, targetPublic: "Signature Gatherers", objective: "Collect 10,000 signatures by March 31", task: "Research legal requirements for signature gatherers and petitions", priority: "🔴 High", owner: "Goud", deadline: "2026-03-10", status: "⬜ Not Started", notes: "" },
  { id: 4, targetPublic: "Signature Gatherers", objective: "Collect 10,000 signatures by March 31", task: "Secure L2 or data access for targeting", priority: "🔴 High", owner: "Sophie, Goud", deadline: "", status: "⬜ Not Started", notes: "Discuss at team meeting" },
  { id: 5, targetPublic: "Signature Gatherers", objective: "Collect 10,000 signatures by March 31", task: "Check feasibility of collecting at caucus on 3/17", priority: "🔴 High", owner: "Goud", deadline: "2026-03-10", status: "⬜ Not Started", notes: "3/7/26: Texted Mike Carey — he will follow up" },
  { id: 6, targetPublic: "Media", objective: "Favorable coverage in key outlets by state convention (April 25)", task: "Create media list for Phil's district", priority: "🟠 Medium", owner: "Alex", deadline: "2026-03-11", status: "⬜ Not Started", notes: "" },
  { id: 7, targetPublic: "Media", objective: "Favorable coverage in key outlets by state convention (April 25)", task: "Research dark money/Malloy connections (Reef Capital Partners, Torus)", priority: "🟠 Medium", owner: "Alex", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 8, targetPublic: "Media", objective: "Favorable coverage in key outlets by state convention (April 25)", task: "Distribute press releases on Celeste's voting record and dark money connections", priority: "🟠 Medium", owner: "Alex", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 9, targetPublic: "Media", objective: "Favorable coverage in key outlets by state convention (April 25)", task: "Provide talking points and opposition research to friendly media contacts", priority: "🟠 Medium", owner: "Alex", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 10, targetPublic: "Media", objective: "Favorable coverage in key outlets by state convention (April 25)", task: "Schedule Phil for interviews at key outlets", priority: "🟠 Medium", owner: "Phil, Alex", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 11, targetPublic: "Media", objective: "Favorable coverage in key outlets by state convention (April 25)", task: "Monitor and respond to opponent coverage", priority: "🟠 Medium", owner: "", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 12, targetPublic: "Likely Voters in CD3", objective: "Reach likely voters with Phil's message by election day", task: "Document Celeste's voting record and how Phil would be different", priority: "🟡 Low", owner: "", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 13, targetPublic: "Likely Voters in CD3", objective: "Reach likely voters with Phil's message by election day", task: "Research Celeste's donors and cross-check with Cox donors and her legislation", priority: "🟡 Low", owner: "", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 14, targetPublic: "Likely Voters in CD3", objective: "Reach likely voters with Phil's message by election day", task: "Develop Yellowcake caucus talking points as differentiator", priority: "🟡 Low", owner: "", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 15, targetPublic: "Donors", objective: "Raise funds by primary date", task: "Phil to schedule and conduct meetings with major funders", priority: "🟠 Medium", owner: "Phil", deadline: "", status: "⬜ Not Started", notes: "" },
  { id: 16, targetPublic: "Donors", objective: "Launch updated website by March 9", task: "Sophie, Alex, Goud, Phil complete website update", priority: "🔴 High", owner: "Sophie, Alex, Goud, Phil", deadline: "2026-03-08", status: "⬜ Not Started", notes: "Discuss at team meeting" },
  { id: 17, targetPublic: "Donors", objective: "Establish compliance framework by March 15", task: "Move control of lymanforutah@gmail.com to Sophie or Phil", priority: "🔴 High", owner: "Sophie", deadline: "", status: "⬜ Not Started", notes: "Discuss at team meeting" },
  { id: 18, targetPublic: "Donors", objective: "Establish compliance framework by March 15", task: "Prepare response for Les allegations", priority: "🔴 High", owner: "Goud, Alex", deadline: "2026-03-31", status: "⬜ Not Started", notes: "" },
  { id: 19, targetPublic: "Donors", objective: "Establish compliance framework by March 15", task: "Document legal requirements for all campaign activities", priority: "🔴 High", owner: "Goud, Phil", deadline: "2026-03-08", status: "⬜ Not Started", notes: "Discuss at team meeting" },
];

const EMPTY_FORM = { targetPublic:"", objective:"", task:"", priority:"", owner:"", deadline:"", status:"⬜ Not Started", notes:"" };

// ── Helpers ───────────────────────────────────────────────────────────────────
function Modal({ open, onClose, children }) {
  useEffect(() => {
    const h = e => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div style={{ position:"fixed", inset:0, zIndex:1000, background:"rgba(10,18,35,0.72)", backdropFilter:"blur(4px)", display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background:"#fff", borderRadius:"16px", width:"100%", maxWidth:"560px", boxShadow:"0 32px 80px rgba(0,0,0,0.35)", animation:"slideUp 0.22s cubic-bezier(.16,1,.3,1)", maxHeight:"90vh", overflowY:"auto" }}>
        {children}
      </div>
    </div>
  );
}

function Field({ label, required, error, children }) {
  return (
    <div style={{ marginBottom:"1rem" }}>
      <label style={{ display:"block", fontSize:"11px", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase", color:error?"#C0392B":"#2E5090", marginBottom:5 }}>
        {label}{required && <span style={{ color:"#C0392B", marginLeft:3 }}>*</span>}
      </label>
      {children}
      {error && <div style={{ fontSize:"11px", color:"#C0392B", marginTop:3 }}>{error}</div>}
    </div>
  );
}

const iStyle = err => ({ width:"100%", padding:"9px 12px", borderRadius:"8px", fontSize:"13px", border:`1.5px solid ${err?"#C0392B":"#CBD5E1"}`, outline:"none", color:"#1A1A2E", background:"#fff", transition:"border-color 0.15s", boxSizing:"border-box" });
const sStyle = err => ({ ...iStyle(err), appearance:"none", backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%232E5090' d='M1 1l5 5 5-5'/%3E%3C/svg%3E")`, backgroundRepeat:"no-repeat", backgroundPosition:"right 12px center", paddingRight:"32px", cursor:"pointer" });

// ── Login ─────────────────────────────────────────────────────────────────────
function LoginScreen({ onSuccess }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [shake, setShake] = useState(false);
  const [show, setShow] = useState(false);

  const attempt = () => {
    if (pw === PASSWORD) {
      onSuccess();
    } else {
      setErr("Incorrect password. Please try again.");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#1B2A4A 0%,#2E5090 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
        @keyframes slideUp{from{opacity:0;transform:translateY(24px) scale(0.97)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
        *{box-sizing:border-box;font-family:'DM Sans',sans-serif;}
        input:focus{border-color:#2E5090 !important;box-shadow:0 0 0 3px rgba(46,80,144,0.12);outline:none;}
      `}</style>
      <div style={{ background:"#fff", borderRadius:"20px", padding:"2.5rem 2.2rem", width:"100%", maxWidth:"380px", boxShadow:"0 32px 80px rgba(0,0,0,0.4)", animation:`${shake?"shake":"slideUp"} 0.4s ease` }}>
        <div style={{ textAlign:"center", marginBottom:"2rem" }}>
          <div style={{ fontSize:"36px", marginBottom:"0.6rem" }}>🔒</div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.5rem", color:"#1B2A4A", marginBottom:6 }}>Phil Lyman for CD3</h1>
          <p style={{ fontSize:"13px", color:"#94A3B8" }}>Campaign Task Manager · Enter password to continue</p>
        </div>
        <Field label="Password" error={err}>
          <div style={{ position:"relative" }}>
            <input
              type={show ? "text" : "password"}
              value={pw}
              onChange={e => { setPw(e.target.value); setErr(""); }}
              onKeyDown={e => { if (e.key === "Enter") attempt(); }}
              placeholder="Enter password…"
              style={{ ...iStyle(err), paddingRight:44 }}
              autoFocus
            />
            <button onClick={() => setShow(s => !s)} style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:"16px", color:"#94A3B8" }}>
              {show ? "🙈" : "👁️"}
            </button>
          </div>
        </Field>
        <button onClick={attempt} style={{ width:"100%", padding:"12px", borderRadius:"10px", border:"none", background:"linear-gradient(135deg,#1B2A4A,#2E5090)", color:"#fff", fontSize:"14px", fontWeight:700, cursor:"pointer", marginTop:"0.4rem", boxShadow:"0 4px 14px rgba(27,42,74,0.3)" }}>
          Unlock →
        </button>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [authed, setAuthed] = useState(false);
  const [tasks, setTasks] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [filterTP, setFilterTP] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [successMsg, setSuccessMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Use localStorage for persistence in the hosted version
  const loadTasks = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setTasks(saved ? JSON.parse(saved) : INITIAL_TASKS);
    } catch {
      setTasks(INITIAL_TASKS);
    }
  };

  const saveTasks = updated => {
    setTasks(updated);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); }
    catch (e) { console.error("Save failed", e); }
  };

  const handleLogin = () => { setAuthed(true); loadTasks(); };

  if (!authed) return <LoginScreen onSuccess={handleLogin} />;
  if (!tasks) return null;

  const objectives = form.targetPublic ? OBJECTIVES[form.targetPublic] || [] : [];

  const handleChange = (field, value) => {
    setForm(f => { const n={...f,[field]:value}; if(field==="targetPublic") n.objective=""; return n; });
    if (errors[field]) setErrors(e => ({...e,[field]:""}));
  };

  const validate = () => {
    const e={};
    if(!form.targetPublic) e.targetPublic="Required";
    if(!form.objective) e.objective="Required";
    if(!form.task.trim()) e.task="Required";
    if(!form.priority) e.priority="Required";
    if(!form.owner) e.owner="Required";
    if(!form.deadline) e.deadline="Required";
    return e;
  };

  const handleSubmit = () => {
    const e=validate(); if(Object.keys(e).length){setErrors(e);return;}
    let updated;
    if (editingId) {
      updated = tasks.map(t => t.id===editingId ? {...form,id:editingId} : t);
      setSuccessMsg("Task updated!");
    } else {
      const newId = Math.max(0,...tasks.map(t=>t.id))+1;
      updated = [...tasks, {...form,id:newId}];
      setSuccessMsg("Task added!");
    }
    saveTasks(updated);
    setShowModal(false); setForm(EMPTY_FORM); setErrors({}); setEditingId(null);
    setTimeout(()=>setSuccessMsg(""),3000);
  };

  const openEdit = t => { setForm({...t}); setEditingId(t.id); setErrors({}); setShowModal(true); };
  const openAdd  = () => { setForm(EMPTY_FORM); setEditingId(null); setErrors({}); setShowModal(true); };

  const deleteTask = id => {
    saveTasks(tasks.filter(t=>t.id!==id));
    setConfirmDelete(null); setSuccessMsg("Task deleted.");
    setTimeout(()=>setSuccessMsg(""),2500);
  };

  const updateStatus = (id, status) => saveTasks(tasks.map(t=>t.id===id?{...t,status}:t));

  const filtered = tasks.filter(t =>
    (filterTP==="All"||t.targetPublic===filterTP) &&
    (filterStatus==="All"||t.status===filterStatus)
  );
  const grouped = TARGET_PUBLICS.reduce((acc,tp)=>{
    const g=filtered.filter(t=>t.targetPublic===tp);
    if(g.length) acc[tp]=g; return acc;
  },{});

  const stats = {
    total: tasks.length,
    done: tasks.filter(t=>t.status==="✅ Done").length,
    inProgress: tasks.filter(t=>t.status==="🔄 In Progress").length,
    notStarted: tasks.filter(t=>t.status==="⬜ Not Started").length,
  };

  const exportCSV = () => {
    const headers = ["Target Public","Objective","Task","Priority","Owner","Deadline","Status","Notes"];
    const rows = tasks.map(t=>[t.targetPublic,t.objective,t.task,t.priority,t.owner,t.deadline,t.status,t.notes]
      .map(v=>`"${(v||"").replace(/"/g,'""')}"`).join(","));
    const csv = [headers.join(","),...rows].join("\n");
    const blob = new Blob([csv],{type:"text/csv;charset=utf-8;"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href=url; a.setAttribute("download","Phil_Lyman_CD3_Tasks.csv");
    document.body.appendChild(a); a.click();
    document.body.removeChild(a); URL.revokeObjectURL(url);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{font-family:'DM Sans',sans-serif;background:#EEF2F7;min-height:100vh;}
        @keyframes slideUp{from{opacity:0;transform:translateY(24px) scale(0.97)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
        .task-row:hover{background:#F0F5FF !important;}
        .status-select{border:none;background:transparent;font-size:12px;cursor:pointer;font-family:inherit;}
        .status-select:focus{outline:none;}
        .btn-icon:hover{opacity:0.7;}
        select:focus,input:focus,textarea:focus{border-color:#2E5090 !important;box-shadow:0 0 0 3px rgba(46,80,144,0.12);}
      `}</style>

      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#1B2A4A 0%,#2E5090 100%)", padding:"2rem 2.5rem 1.5rem", boxShadow:"0 4px 24px rgba(27,42,74,0.18)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:"1rem" }}>
            <div>
              <div style={{ fontSize:"11px", fontWeight:700, letterSpacing:"0.15em", color:"#90B4E8", textTransform:"uppercase", marginBottom:6 }}>Campaign Strategy</div>
              <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.4rem,3vw,1.9rem)", color:"#fff", lineHeight:1.1, marginBottom:4 }}>Phil Lyman for CD3</h1>
              <div style={{ fontSize:"13px", color:"#A8C4E8" }}>Task Manager · Primary: June 23, 2026</div>
            </div>
            <div style={{ display:"flex", gap:"0.6rem", alignItems:"center" }}>
              <button onClick={() => setAuthed(false)} style={{ padding:"9px 16px", borderRadius:"8px", fontSize:"12px", fontWeight:600, background:"rgba(255,255,255,0.1)", color:"#fff", border:"1.5px solid rgba(255,255,255,0.2)", cursor:"pointer" }}>🔒 Lock</button>
              <button onClick={exportCSV} style={{ padding:"9px 16px", borderRadius:"8px", fontSize:"12px", fontWeight:600, background:"rgba(255,255,255,0.12)", color:"#fff", border:"1.5px solid rgba(255,255,255,0.25)", cursor:"pointer" }}>↓ Export CSV</button>
              <button onClick={openAdd} style={{ padding:"10px 20px", borderRadius:"8px", fontSize:"13px", fontWeight:700, background:"#fff", color:"#1B2A4A", border:"none", cursor:"pointer", boxShadow:"0 2px 12px rgba(0,0,0,0.15)" }}>+ Add Task</button>
            </div>
          </div>
          <div style={{ display:"flex", gap:"0.8rem", marginTop:"1.4rem", flexWrap:"wrap" }}>
            {[{label:"Total",value:stats.total,color:"#fff"},{label:"✅ Done",value:stats.done,color:"#6EE7B7"},{label:"🔄 In Progress",value:stats.inProgress,color:"#FCD34D"},{label:"⬜ Not Started",value:stats.notStarted,color:"#93C5FD"},{label:"% Complete",value:stats.total?Math.round(stats.done/stats.total*100)+"%":"0%",color:"#C4B5FD"}]
              .map(s=>(
                <div key={s.label} style={{ background:"rgba(255,255,255,0.1)", borderRadius:"10px", padding:"8px 16px", textAlign:"center", minWidth:80 }}>
                  <div style={{ fontSize:"18px", fontWeight:700, color:s.color }}>{s.value}</div>
                  <div style={{ fontSize:"10px", color:"#A8C4E8", letterSpacing:"0.05em" }}>{s.label}</div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {successMsg && (
        <div style={{ position:"fixed", top:20, right:20, zIndex:2000, background:"#0B5345", color:"#fff", padding:"12px 20px", borderRadius:"10px", fontSize:"13px", fontWeight:600, boxShadow:"0 8px 24px rgba(0,0,0,0.2)", animation:"fadeIn 0.2s ease" }}>
          {successMsg}
        </div>
      )}

      {/* Filters */}
      <div style={{ maxWidth:1100, margin:"1.4rem auto 0", padding:"0 2rem" }}>
        <div style={{ display:"flex", gap:"0.6rem", flexWrap:"wrap", alignItems:"center" }}>
          <span style={{ fontSize:"11px", fontWeight:700, color:"#64748B", letterSpacing:"0.08em", textTransform:"uppercase" }}>Filter:</span>
          {["All",...TARGET_PUBLICS].map(tp=>(
            <button key={tp} onClick={()=>setFilterTP(tp)} style={{ padding:"5px 12px", borderRadius:"20px", fontSize:"11px", fontWeight:600, border:"1.5px solid", borderColor:filterTP===tp?"#2E5090":"#CBD5E1", background:filterTP===tp?"#2E5090":"#fff", color:filterTP===tp?"#fff":"#475569", cursor:"pointer" }}>{tp}</button>
          ))}
          <div style={{ width:1, height:20, background:"#CBD5E1", margin:"0 4px" }}/>
          {["All",...STATUSES].map(s=>(
            <button key={s} onClick={()=>setFilterStatus(s)} style={{ padding:"5px 12px", borderRadius:"20px", fontSize:"11px", fontWeight:600, border:"1.5px solid", borderColor:filterStatus===s?"#0B5345":"#CBD5E1", background:filterStatus===s?"#0B5345":"#fff", color:filterStatus===s?"#fff":"#475569", cursor:"pointer" }}>{s}</button>
          ))}
        </div>
      </div>

      {/* Task Groups */}
      <div style={{ maxWidth:1100, margin:"1.2rem auto 3rem", padding:"0 2rem" }}>
        {Object.keys(grouped).length===0 && (
          <div style={{ textAlign:"center", padding:"3rem", color:"#94A3B8", fontSize:"14px" }}>No tasks match the current filters.</div>
        )}
        {Object.entries(grouped).map(([tp,tpTasks])=>{
          const c=TP_COLORS[tp]||{bg:"#1B2A4A",light:"#F0F5FF"};
          return (
            <div key={tp} style={{ marginBottom:"1.4rem", borderRadius:"12px", overflow:"hidden", boxShadow:"0 2px 12px rgba(0,0,0,0.07)" }}>
              <div style={{ background:c.bg, padding:"11px 18px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ color:"#fff", fontWeight:700, fontSize:"13px", letterSpacing:"0.04em" }}>{tp.toUpperCase()}</span>
                <span style={{ background:"rgba(255,255,255,0.2)", color:"#fff", borderRadius:"20px", padding:"2px 10px", fontSize:"11px", fontWeight:600 }}>{tpTasks.length} task{tpTasks.length!==1?"s":""}</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"2.5fr 1.8fr 80px 130px 110px 80px 36px", background:c.light, padding:"7px 16px", fontSize:"10px", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase", color:c.bg, gap:8 }}>
                <div>Task</div><div>Objective</div><div>Priority</div><div>Owner</div><div>Deadline</div><div>Status</div><div></div>
              </div>
              {tpTasks.map((task,i)=>(
                <div key={task.id} className="task-row" style={{ display:"grid", gridTemplateColumns:"2.5fr 1.8fr 80px 130px 110px 80px 36px", padding:"10px 16px", gap:8, alignItems:"center", background:i%2===0?"#fff":"#FAFBFD", borderBottom:"1px solid #EEF2F7", transition:"background 0.12s" }}>
                  <div>
                    <div style={{ fontSize:"13px", color:"#1A1A2E", fontWeight:500, lineHeight:1.35 }}>{task.task}</div>
                    {task.notes && <div style={{ fontSize:"11px", color:"#94A3B8", marginTop:2, fontStyle:"italic" }}>{task.notes}</div>}
                  </div>
                  <div style={{ fontSize:"11px", color:"#64748B", lineHeight:1.35 }}>{task.objective}</div>
                  <div style={{ fontSize:"12px" }}>{task.priority}</div>
                  <div style={{ fontSize:"12px", color:"#334155", fontWeight:500 }}>{task.owner||<span style={{color:"#CBD5E1"}}>—</span>}</div>
                  <div style={{ fontSize:"12px", color:task.deadline?"#334155":"#CBD5E1" }}>
                    {task.deadline ? new Date(task.deadline+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"2-digit"}) : "—"}
                  </div>
                  <div>
                    <select className="status-select" value={task.status} onChange={e=>updateStatus(task.id,e.target.value)} style={{ fontSize:"11px", fontWeight:500, color:"#334155" }}>
                      {STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div style={{ display:"flex", gap:4 }}>
                    <button className="btn-icon" onClick={()=>openEdit(task)} title="Edit" style={{ background:"none", border:"none", cursor:"pointer", fontSize:"14px", padding:"2px" }}>✏️</button>
                    <button className="btn-icon" onClick={()=>setConfirmDelete(task.id)} title="Delete" style={{ background:"none", border:"none", cursor:"pointer", fontSize:"14px", padding:"2px" }}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Add/Edit Modal */}
      <Modal open={showModal} onClose={()=>{setShowModal(false);setForm(EMPTY_FORM);setErrors({});setEditingId(null);}}>
        <div style={{ padding:"1.6rem 1.8rem 0" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.4rem" }}>
            <div>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.25rem", color:"#1B2A4A" }}>{editingId?"Edit Task":"Add New Task"}</h2>
              <p style={{ fontSize:"12px", color:"#94A3B8", marginTop:2 }}>Fields marked * are required</p>
            </div>
            <button onClick={()=>{setShowModal(false);setForm(EMPTY_FORM);setErrors({});setEditingId(null);}} style={{ background:"none", border:"none", fontSize:"20px", cursor:"pointer", color:"#94A3B8" }}>✕</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 1rem" }}>
            <Field label="Target Public" required error={errors.targetPublic}>
              <select value={form.targetPublic} onChange={e=>handleChange("targetPublic",e.target.value)} style={sStyle(errors.targetPublic)}>
                <option value="">Select…</option>
                {TARGET_PUBLICS.map(tp=><option key={tp} value={tp}>{tp}</option>)}
              </select>
            </Field>
            <Field label="Priority" required error={errors.priority}>
              <select value={form.priority} onChange={e=>handleChange("priority",e.target.value)} style={sStyle(errors.priority)}>
                <option value="">Select…</option>
                {PRIORITIES.map(p=><option key={p} value={p}>{p}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Objective" required error={errors.objective}>
            <select value={form.objective} onChange={e=>handleChange("objective",e.target.value)} disabled={!form.targetPublic} style={{...sStyle(errors.objective),opacity:form.targetPublic?1:0.5}}>
              <option value="">{form.targetPublic?"Select objective…":"Select a target public first"}</option>
              {objectives.map(o=><option key={o} value={o}>{o}</option>)}
              <option value="__custom__">＋ Enter custom objective…</option>
            </select>
            {form.objective==="__custom__" && <input type="text" placeholder="Type custom objective…" style={{...iStyle(false),marginTop:6}} onChange={e=>handleChange("objective",e.target.value||"__custom__")}/>}
          </Field>
          <Field label="Task Description" required error={errors.task}>
            <textarea value={form.task} onChange={e=>handleChange("task",e.target.value)} placeholder="Describe the specific task…" rows={2} style={{...iStyle(errors.task),resize:"vertical",lineHeight:1.5}}/>
          </Field>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 1rem" }}>
            <Field label="Owner" required error={errors.owner}>
              <select value={form.owner} onChange={e=>handleChange("owner",e.target.value)} style={sStyle(errors.owner)}>
                <option value="">Select…</option>
                {OWNERS.map(o=><option key={o} value={o}>{o}</option>)}
                <option value="__custom__">＋ Other…</option>
              </select>
              {form.owner==="__custom__" && <input type="text" placeholder="Enter name(s)…" style={{...iStyle(false),marginTop:6}} onChange={e=>handleChange("owner",e.target.value||"__custom__")}/>}
            </Field>
            <Field label="Due Date" required error={errors.deadline}>
              <input type="date" value={form.deadline} onChange={e=>handleChange("deadline",e.target.value)} style={iStyle(errors.deadline)}/>
            </Field>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 1rem" }}>
            <Field label="Status">
              <select value={form.status} onChange={e=>handleChange("status",e.target.value)} style={sStyle(false)}>
                {STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Notes">
              <input type="text" value={form.notes} onChange={e=>handleChange("notes",e.target.value)} placeholder="Optional notes…" style={iStyle(false)}/>
            </Field>
          </div>
        </div>
        <div style={{ padding:"1rem 1.8rem 1.4rem", display:"flex", gap:"0.6rem", justifyContent:"flex-end", borderTop:"1px solid #EEF2F7", marginTop:"0.8rem" }}>
          <button onClick={()=>{setShowModal(false);setForm(EMPTY_FORM);setErrors({});setEditingId(null);}} style={{ padding:"9px 20px", borderRadius:"8px", border:"1.5px solid #CBD5E1", background:"#fff", color:"#64748B", fontSize:"13px", fontWeight:600, cursor:"pointer" }}>Cancel</button>
          <button onClick={handleSubmit} style={{ padding:"9px 24px", borderRadius:"8px", border:"none", background:"linear-gradient(135deg,#1B2A4A,#2E5090)", color:"#fff", fontSize:"13px", fontWeight:700, cursor:"pointer", boxShadow:"0 2px 10px rgba(27,42,74,0.25)" }}>
            {editingId?"Save Changes":"Add Task"}
          </button>
        </div>
      </Modal>

      {/* Confirm Delete */}
      <Modal open={!!confirmDelete} onClose={()=>setConfirmDelete(null)}>
        <div style={{ padding:"1.8rem" }}>
          <h2 style={{ fontFamily:"'Playfair Display',serif", color:"#1B2A4A", marginBottom:8 }}>Delete Task?</h2>
          <p style={{ fontSize:"13px", color:"#64748B", marginBottom:"1.4rem" }}>This action cannot be undone.</p>
          <div style={{ display:"flex", gap:"0.6rem", justifyContent:"flex-end" }}>
            <button onClick={()=>setConfirmDelete(null)} style={{ padding:"9px 20px", borderRadius:"8px", border:"1.5px solid #CBD5E1", background:"#fff", color:"#64748B", fontSize:"13px", fontWeight:600, cursor:"pointer" }}>Cancel</button>
            <button onClick={()=>deleteTask(confirmDelete)} style={{ padding:"9px 20px", borderRadius:"8px", border:"none", background:"#C0392B", color:"#fff", fontSize:"13px", fontWeight:700, cursor:"pointer" }}>Delete</button>
          </div>
        </div>
      </Modal>
    </>
  );
}
