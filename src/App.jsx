import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [openSection, setOpenSection] = useState("cpp");
  const [xp, setXp] = useState(0);
  const [drugInput, setDrugInput] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

 const cpp = [
  "##UNIT1 Introduction to Clinical Pharmacy",
  "Definition, evolution, scope of clinical pharmacy",
  "National and international scenario of clinical pharmacy practice",
  "Pharmaceutical care concept",
  "Ward round participation",
  "Drug therapy review",
  "Medication order review",
  "Chart endorsement",
  "Clinical review",
  "Pharmacist interventions",

  "##UNIT2 Clinical Pharmacy Services",
  "Patient medication history interview",
  "Medicine information services basic concepts",
  "Poison information services basic concepts",
  "Pharmacovigilance",
  "Hemovigilance",
  "Materiovigilance",
  "Adverse Events Following Immunization (AEFI)",
  "Patient medication counselling",
  "Drug utilization evaluation (DUE)",
  "Documentation of clinical pharmacy services",
  "Quality assurance of clinical pharmacy services",

  "##UNIT3 Patient Data Analysis",
  "Patient case history structure",
  "Significance in drug therapy management",
  "Common medical abbreviations and terminologies",
  "Verbal communication skills",
  "Non-verbal communication skills",
  "Communication application in patient care",

  "##UNIT4 Laboratory Data Interpretation I",
  "Hematological tests",
  "Renal function tests",
  "Liver function tests",

  "##UNIT5 Laboratory Data Interpretation II",
  "Tests associated with cardiac disorders",
  "Pulmonary function tests",
  "Thyroid function tests",
  "Fluid and electrolyte balance",
  "Microbiological culture and sensitivity tests",

  "##UNIT6 Medicine & Poison Information Services",
  "Medicine Information Service definition and need",
  "Resources of medicine information",
  "Systematic approach to answering queries",
  "Preparation of verbal responses",
  "Preparation of written responses",
  "Establishment of Drug Information Centre (DIC)",
  "Poison Information Service definition",
  "Need of poison information service",
  "Organization of poison information centre",
  "Functions of poison information centre"
];

 const pti = [
  "##UNIT1 Cardiovascular System",
  "Hypertension",
  "Congestive cardiac failure",
  "Acute coronary syndrome",
  "Arrhythmias",
  "Hyperlipidemias",

  "##UNIT2 Respiratory & Endocrine System",
  "Asthma",
  "Chronic obstructive pulmonary disease (COPD)",
  "Drug-induced pulmonary diseases",
  "Diabetes mellitus",
  "Thyroid diseases",

  "##UNIT3 Gastrointestinal System I",
  "Peptic ulcer disease",
  "Reflux esophagitis",
  "Inflammatory bowel disease",
  "Jaundice",
  "Hepatitis",

  "##UNIT4 Gastrointestinal System II & Hematology",
  "Cirrhosis",
  "Diarrhea",
  "Constipation",
  "Drug-induced liver disease",
  "Anemia",
  "Deep vein thrombosis",
  "Drug-induced hematological disorders",

  "##UNIT5 Bone and Joint Disorders",
  "Rheumatoid arthritis",
  "Osteoarthritis",
  "Gout",
  "Osteoporosis",

  "##UNIT6 Dermatological Diseases",
  "Psoriasis",
  "Eczema",
  "Scabies",
  "Impetigo",
  "Drug-induced skin disorders",

  "##UNIT7 Ophthalmology",
  "Conjunctivitis",
  "Glaucoma"
];

  const hcp = [
  "##UNIT1 Hospital Pharmacy Basics",
  "Definition and classification of hospitals",
  "Organizational structure of hospitals",
  "Hospital pharmacy definition",
  "Relationship with other departments",
  "Legal requirements",
  "Workload statistics",
  "Infrastructure",
  "Budget",
  "Management",

  "##UNIT2 Hospital Drug Policy",
  "Pharmacy and Therapeutics Committee",
  "Infection Control Committee",
  "Research and Ethics Committee",
  "Management of medicines as per NABH",

  "##UNIT3 Hospital Pharmacy Operations",
  "Hospital formulary and its development",
  "Therapeutic guideline development",
  "Drug procurement process",
  "Inventory control methods",
  "Drug distribution methods",
  "Intravenous admixtures",
  "Hospital waste management",

  "##UNIT4 Education and Training",
  "Training of technical staff",
  "Continuing education for pharmacists",
  "Training of pharmacy students",
  "Training of medical and nursing staff",
  "Drug and therapeutics newsletter",

  "##UNIT5 Community Pharmacy Practice",
  "Roles and responsibilities of community pharmacist",
  "Relationship with other healthcare providers",
  "Legal requirements for starting a community pharmacy",
  "Site selection layout and design",
  "Drug display and super drug store model",
  "Accounts and audits",
  "Good dispensing practices",
  "Software and databases used",
  "Entrepreneurship in community pharmacy",

  "##UNIT6 Prescription and Patient Care",
  "Prescription legal requirements",
  "Prescription interpretation",
  "Prescription related problems",
  "Management of headache",
  "Management of pyrexia",
  "Management of menstrual pain",
  "Management of food and drug allergy",
  "OTC medications rational use",
  "Medication counselling",
  "Patient information leaflets",
  "Medication adherence definition",
  "Factors affecting adherence",
  "Strategies to improve adherence",
  "Patient referral",
  "ADR monitoring in community pharmacy",

  "##UNIT7 Health Promotion",
  "Health promotion activities",
  "Family planning",
  "Health screening",
  "First aid",
  "Prevention of communicable diseases",
  "Prevention of non communicable diseases",
  "Smoking cessation",
  "Child and mother care",
  "National health programs malaria",
  "National health programs tuberculosis",
  "Home Medicines Review definition",
  "Home Medicines Review objectives",
  "Home Medicines Review guidelines",
  "Home Medicines Review method",
  "Home Medicines Review outcomes",
  "Research in community pharmacy practice"
];

 const cr = [
  "##UNIT1 Drug Development Process",
  "Introduction to drug development process",
  "Various approaches to drug discovery",
  "Investigational New Drug application submission",

  "##UNIT2 Ethics in Biomedical Research",
  "Ethical issues in biomedical research",
  "Principles of ethics in biomedical research",
  "Ethical committee / Institutional Review Board constitution",
  "Functions of ethical committee",
  "Challenges in implementation of ethical guidelines",
  "ICH GCP guidelines",
  "ICMR guidelines in conduct of clinical trials",
  "Drug safety reporting",

  "##UNIT3 Types and Designs in Clinical Research",
  "Planning and execution of clinical trials",
  "Various phases of clinical trials",
  "Bioavailability studies",
  "Bioequivalence studies",
  "Simple randomization",
  "Restricted randomization",
  "Blocking method",
  "Stratification",
  "Experimental methods",
  "Quasi experimental methods",
  "Observational methods",
  "Prospective studies",
  "Retrospective studies",
  "Cohort study",
  "Case control study",
  "Cross sectional study",
  "Clinical and physiological outcome measures",
  "Humanistic outcome measures",
  "Economic outcome measures",

  "##UNIT4 Clinical Trial Study Team",
  "Roles of Investigator",
  "Roles of Study Coordinator",
  "Roles of Sponsor",
  "Roles of Monitor",
  "Roles of Contract Research Organization",

  "##UNIT5 Clinical Trial Documents",
  "Protocol preparation",
  "Investigator Brochure",
  "Informed Consent Form",
  "Case Report Forms",
  "Contracts and agreements",
  "Diary cards",

  "##UNIT6 Clinical Trial Start Up Activities",
  "Site feasibility studies",
  "Site and investigator selection",
  "Pre study visit",
  "Investigator meeting",
  "Clinical trial agreement execution",
  "Ethics committee document preparation and submission",

  "##UNIT7 Investigational Product",
  "Procurement of investigational product",
  "Storage of investigational product",

  "##UNIT8 Filing Procedures Monitoring and Close Out",
  "Essential documents for clinical trial",
  "Trial Master File preparation and maintenance",
  "Investigator Site File",
  "Pharmacy File",
  "Site initiation visit",
  "Preparation and conduct of monitoring visit",
  "Review of source documents",
  "Review of CRF",
  "Review of ICF",
  "IP storage accountability and reconciliation",
  "Study procedure review",
  "EC communications",
  "Safety reporting",
  "Monitoring visit reporting and follow up",
  "Close out visit",
  "Study related documents collection",
  "Archival requirement",
  "Investigational product reconciliation and destruction",
  "Close out visit report",

  "##UNIT9 Quality Assurance and Quality Control",
  "Types of audits",
  "Audit criteria",
  "Audit process",
  "Responsibilities of stakeholders in audit",
  "Audit follow up and documentation",
  "Audit resolution",
  "Preparing for FDA inspections",
  "Fraud and misconduct management",

  "##UNIT10 Clinical Trial Data Management",
  "Infrastructure and system requirement for data management",
  "Electronic data capture systems",
  "Selection and implementation of new systems",
  "System validation and test procedures",
  "Coding dictionaries",
  "Data migration and archival",
  "Standard Operating Procedures",
  "Data management plan",
  "CRF and database design considerations",
  "Study setup",
  "Data entry",
  "CRF tracking and corrections",
  "Data cleaning",
  "Managing laboratory and ADR data",
  "Data transfer and database lock",
  "Quality Control and Quality Assurance in CDM",
  "Data mining and warehousing"
];

  const skills = [
    "Excel Data Analytics","Statistics","Tableau","Power BI","Python Basics","Pandas","NumPy","Matplotlib","SQL","Machine Learning","Deep Learning","Computer Vision","NLP","Kaggle Practice","Healthcare Data Projects"
  ];

  const [missions, setMissions] = useState([
    { name: "Case Presentation", done: false },
    { name: "Record Completion", done: false },
    { name: "University Exam June 9", done: false }
  ]);

  const [drugTopics, setDrugTopics] = useState([]);
  const [pgProgress, setPgProgress] = useState({});
  const [skillProgress, setSkillProgress] = useState({});
  const [pgNotes, setPgNotes] = useState("");
  const [clinicalLog, setClinicalLog] = useState("");
  const [recordLog, setRecordLog] = useState("");
  const [pptLog, setPptLog] = useState("");
  const [warChest, setWarChest] = useState("");
  const [warCardio, setWarCardio] = useState("");
  const [warGenMed, setWarGenMed] = useState("");
  const [warGastro, setWarGastro] = useState("");
const [warOphthal, setWarOphthal] = useState("");
const [warOrtho, setWarOrtho] = useState("");
const [warDerma, setWarDerma] = useState("");
const [warCounselling, setWarCounselling] = useState("");
const [warDrugStore, setWarDrugStore] = useState("");
const [warDilution, setWarDilution] = useState("");
const [warLog, setWarLog] = useState("");
  const [timeAudit, setTimeAudit] = useState({ sleep:"", study:"", skills:"", phone:"" });
  const [moneyAudit, setMoneyAudit] = useState({ income:"", expense:"", wasteSpend:"" });
  const [hourLog, setHourLog] = useState(Array.from({ length: 24 }, () => ""));

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("mousufa_os_data") || "{}");
    setXp(saved.xp || 0);
    setMissions(saved.missions || missions);
    setDrugTopics(saved.drugTopics || []);
    setPgProgress(saved.pgProgress || {});
    setSkillProgress(saved.skillProgress || {});
    setPgNotes(saved.pgNotes || "");
    setClinicalLog(saved.clinicalLog || "");
    setTimeAudit(saved.timeAudit || { sleep:"", study:"", skills:"", phone:"" });
    setMoneyAudit(saved.moneyAudit || { income:"", expense:"", wasteSpend:"" });
    setHourLog(saved.hourLog || Array.from({ length: 24 }, () => ""));
  }, []);  useEffect(() => {
    localStorage.setItem("mousufa_os_data", JSON.stringify({
      xp, missions, drugTopics, pgProgress, skillProgress, pgNotes, clinicalLog, timeAudit, moneyAudit, hourLog
    }));
  }, [xp, missions, drugTopics, pgProgress, skillProgress, pgNotes, clinicalLog, timeAudit, moneyAudit, hourLog]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const cycleMission = (i) => {
    const arr = [...missions];
    arr[i].done = !arr[i].done;
    setMissions(arr);
    setXp(arr[i].done ? xp + 10 : Math.max(0, xp - 10));
  };

  const addDrug = () => {
    if (drugInput.trim() !== "") {
      setDrugTopics([...drugTopics, { name: drugInput, state: 0 }]);
      setDrugInput("");
    }
  };

  const cycleDrug = (i) => {
    const arr = [...drugTopics];
    arr[i].state = (arr[i].state + 1) % 4;
    setDrugTopics(arr);
  };

  const deleteDrug = (i) => {
    setDrugTopics(drugTopics.filter((_, idx) => idx !== i));
  };

  const togglePg = (topic) => {
    const updated = { ...pgProgress, [topic]: !pgProgress[topic] };
    setPgProgress(updated);
    setXp(updated[topic] ? xp + 2 : Math.max(0, xp - 2));
  };

  const toggleSkill = (topic) => {
    const updated = { ...skillProgress, [topic]: !skillProgress[topic] };
    setSkillProgress(updated);
    setXp(updated[topic] ? xp + 3 : Math.max(0, xp - 3));
  };

  const productivityScore = Math.max(0, Math.min(100, Math.floor(((Number(timeAudit.study||0)+Number(timeAudit.skills||0))/8)*100)));
  const financeScore = Number(moneyAudit.income||0) - Number(moneyAudit.expense||0);
  const pgPercent = Math.floor((Object.values(pgProgress).filter(Boolean).length/(cpp.length+pti.length+hcp.length+cr.length))*100);
  const skillPercent = Math.floor((Object.values(skillProgress).filter(Boolean).length/skills.length)*100);

  const sectionCount = (arr) => arr.filter(t => pgProgress[t]).length;

  const renderSection = (id, title, arr) => (
    <div className="card">
      <div className="item" onClick={() => setOpenSection(openSection===id ? "" : id)}>
        {openSection===id ? "▼" : "▶"} {title} ({sectionCount(arr)}/{arr.length})
      </div>
      {openSection===id && arr.map((t,i)=>(
  t.startsWith("##") ? (
    <div key={i} className="item" style={{background:"#f7bfd7",fontWeight:"900",color:"#a00050"}}>
      {t.replace("##","")}
    </div>
  ) : (
    <div key={i} className="item" onClick={()=>togglePg(t)}>
      {pgProgress[t] ? "✅" : "⬜"} {t}
    </div>
  )
))}
    </div>
  );

  return (
    <div className="app">
      <h1>MOUSUFA OS</h1>
      <p className="clock">{currentTime.toLocaleString()}</p>

      <div className="nav">
        <button onClick={() => setActiveTab("dashboard")}>Dashboard</button>
        <button onClick={() => setActiveTab("pg")}>PG Command Center</button>
        <button onClick={() => setActiveTab("career")}>Data Career</button>
        <button onClick={() => setActiveTab("drug")}>Drug Mastery</button>
        <button onClick={() => setActiveTab("war")}>War Room</button>
        <button onClick={() => setActiveTab("audit")}>Life Audit</button>
      </div>      {activeTab === "dashboard" && (
               <div>
          <div className="card" style={{background:"#ffd6e7",border:"2px solid #d1005c"}}>
            <h2>🚨 EMERGENCY WAR MODE</h2>
            <p><b>UNIVERSITY EXAM:</b> June 9 approaching fast</p>
            <p><b>RECORD SUBMISSION:</b> Pending and critical</p>
            <p><b>CASE PRESENTATION:</b> Must collect strong cases now</p>
          </div>

          <div className="card">
            <h2>Mission Pressure Board</h2>
            <p><b>Total XP:</b> {xp}</p>
            <p><b>PG Progress:</b> {pgPercent}%</p>
            <p><b>Productivity Score:</b> {productivityScore}/100</p>
            <p><b>Net Savings:</b> ₹{financeScore}</p>

            <h3>🔥 Critical Missions</h3>
            {missions.map((m,i)=>
              <div key={i} className="item" onClick={()=>cycleMission(i)}>
                {m.done?"🏅 COMPLETED":"⚠️ PENDING"} {m.name}
              </div>
            )}
          </div>
        </div>
      )}
        

      {activeTab === "pg" && (
        <div>
          <div className="card">
            <h2>PG Syllabus Command Center</h2>
            <textarea rows="3" placeholder="PG Notes" value={pgNotes} onChange={(e)=>setPgNotes(e.target.value)} />
            <textarea rows="3" placeholder="Clinical Posting Learnings" value={clinicalLog} onChange={(e)=>setClinicalLog(e.target.value)} />
          </div>

          {renderSection("cpp","Clinical Pharmacy Practice",cpp)}
          {renderSection("pti","Pharmacotherapeutics",pti)}
          {renderSection("hcp","Hospital & Community Pharmacy",hcp)}
          {renderSection("cr","Clinical Research",cr)}
        </div>
      )}

      {activeTab === "career" && (
        <div className="card">
          <h2>Healthcare Data Career Roadmap</h2>
          {skills.map((t,i)=><div key={i} className="item" onClick={()=>toggleSkill(t)}>{skillProgress[t]?"✅":"⬜"} {t}</div>)}
        </div>
      )}

      {activeTab === "drug" && (
        <div className="card">
          <h2>Drug Mastery Arena</h2>
          <input placeholder="Add Drug Name" value={drugInput} onChange={(e)=>setDrugInput(e.target.value)} />
          <button className="mainbtn" onClick={addDrug}>Add Drug</button>
          {drugTopics.map((d,i)=>(
            <div key={i} className="item flex">
              <span onClick={()=>cycleDrug(i)}>{["⬜","💊","📘","🏅"][d.state]} {d.name}</span>
              <span onClick={()=>deleteDrug(i)}>❌</span>
            </div>
          ))}
        </div>
      )}
      {activeTab === "audit" && (
        <div className="card">
          <h2>Life Audit Center</h2>
          {hourLog.map((h,i)=>{
            const hr=i===0?12:i>12?i-12:i;
            const ampm=i<12?"AM":"PM";
            return <input key={i} value={h} onChange={(e)=>{const arr=[...hourLog];arr[i]=e.target.value;setHourLog(arr);}} placeholder={`${hr}:00 ${ampm} - What did I do?`} />
          })}
          <input placeholder="Sleep Hours" value={timeAudit.sleep} onChange={(e)=>setTimeAudit({...timeAudit,sleep:e.target.value})}/>
          <input placeholder="Deep Study Hours" value={timeAudit.study} onChange={(e)=>setTimeAudit({...timeAudit,study:e.target.value})}/>
          <input placeholder="Career Skill Hours" value={timeAudit.skills} onChange={(e)=>setTimeAudit({...timeAudit,skills:e.target.value})}/>
          <input placeholder="Phone Waste Hours" value={timeAudit.phone} onChange={(e)=>setTimeAudit({...timeAudit,phone:e.target.value})}/>
          <input placeholder="Monthly Income" value={moneyAudit.income} onChange={(e)=>setMoneyAudit({...moneyAudit,income:e.target.value})}/>
          <input placeholder="Monthly Expense" value={moneyAudit.expense} onChange={(e)=>setMoneyAudit({...moneyAudit,expense:e.target.value})}/>
          <input placeholder="Waste Spend" value={moneyAudit.wasteSpend} onChange={(e)=>setMoneyAudit({...moneyAudit,wasteSpend:e.target.value})}/>
        </div>
      )}
    </div>
  );
}
