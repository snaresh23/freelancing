import { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const S = {
  bg: "#0e0c09",
  card: "#17140f",
  cardAlt: "#1f1b14",
  border: "#2c2418",
  faint: "#3a2e1e",
  accent: "#d4962a",
  accentBg: "#d4962a22",
  green: "#4ade80",
  greenBg: "#4ade8018",
  purple: "#c084fc",
  purpleBg: "#c084fc18",
  red: "#f87171",
  redBg: "#f8717118",
  sky: "#38bdf8",
  skyBg: "#38bdf818",
  text: "#f5f0e8",
  sub: "#9a8878",
  mono: "#c8b89a",
};

const ff = { heading: "'Cormorant Garamond', Georgia, serif", body: "'DM Sans', system-ui, sans-serif", mono: "'Courier New', monospace" };

const revenueData = [
  { wk: "W1", rev: 0 }, { wk: "W2", rev: 0 }, { wk: "W3", rev: 12000 },
  { wk: "W4", rev: 18000 }, { wk: "W5", rev: 30000 }, { wk: "W6", rev: 44000 },
  { wk: "W7", rev: 56000 }, { wk: "W8", rev: 70000 }, { wk: "W9", rev: 85000 },
  { wk: "W10", rev: 102000 }, { wk: "W11", rev: 120000 }, { wk: "W12", rev: 140000 },
];

const fmtRev = (v) => v >= 1000 ? `₹${Math.round(v / 1000)}K` : `₹${v}`;

const mvpData = [
  {
    week: "Week 1", title: "Foundation", accent: S.accent, bg: S.accentBg,
    tasks: [
      { id: "1a", text: "Pick your primary niche: coaches/consultants, local SMBs, or D2C brands" },
      { id: "1b", text: "Build 1 polished demo AI landing page as your hero portfolio piece" },
      { id: "1c", text: "Register as Sole Proprietor on MSME Udyam portal (free, 10 minutes)" },
      { id: "1d", text: "Set up Razorpay or Instamojo — test a payment link end-to-end" },
      { id: "1e", text: "Optimize LinkedIn with 'AI Web Designer for Indian Businesses' headline" },
      { id: "1f", text: "Open a dedicated bank account exclusively for freelance income" },
    ],
  },
  {
    week: "Week 2", title: "Tech Setup", accent: S.purple, bg: S.purpleBg,
    tasks: [
      { id: "2a", text: "Get Claude API key at api.anthropic.com — this is your core AI engine" },
      { id: "2b", text: "Build workflow: client brief → Claude API → polished copy → your HTML template" },
      { id: "2c", text: "Deploy portfolio site on Vercel (free tier) — link to your demo page" },
      { id: "2d", text: "Set up Notion with: Client Tracker, Project Board, Template Library" },
      { id: "2e", text: "Finalize all 4 business templates (see Templates tab)" },
      { id: "2f", text: "Set up Zoho Invoice for GST-compliant billing and payment links" },
    ],
  },
  {
    week: "Week 3", title: "Outreach & Validation", accent: S.green, bg: S.greenBg,
    tasks: [
      { id: "3a", text: "Publish Fiverr gig: 'AI Landing Page in 5 Days' with demo screenshot" },
      { id: "3b", text: "Create Upwork profile — submit 10 tailored, specific proposals this week" },
      { id: "3c", text: "Cold DM 20 local businesses on Instagram/LinkedIn with a value hook" },
      { id: "3d", text: "Join: Indian Freelancers Hub, Indiehackers India, local startup Slack groups" },
      { id: "3e", text: "Offer 2 beta projects at 50% off — in exchange for written testimonials" },
      { id: "3f", text: "Post demo page + AI workflow explanation on LinkedIn — tag local businesses" },
    ],
  },
  {
    week: "Week 4", title: "First Delivery", accent: S.red, bg: S.redBg,
    tasks: [
      { id: "4a", text: "Deliver your first project on time — or early if possible" },
      { id: "4b", text: "Collect written testimonial + before/after screenshot from client" },
      { id: "4c", text: "Publish a brief case study on your portfolio (2–3 sentences, 1 key result)" },
      { id: "4d", text: "Pitch the delivered client a monthly retainer (₹15K/month for updates)" },
      { id: "4e", text: "Document your delivery workflow in Notion — refine what slowed you down" },
      { id: "4f", text: "Lock in official pricing — no more beta discounts from here forward" },
    ],
  },
];

const growthPhases = [
  {
    phase: "Phase 1", weeks: "Weeks 1–4", title: "Build & Validate",
    goal: "₹0 → ₹25K", accent: S.accent, bg: S.accentBg,
    milestones: [
      "Portfolio live on Vercel with demo AI landing page",
      "1–2 beta projects delivered with testimonials collected",
      "All platforms live: Fiverr, Upwork, LinkedIn",
      "Payment pipeline tested and operational",
      "All business templates finalized",
    ],
  },
  {
    phase: "Phase 2", weeks: "Weeks 5–8", title: "Win Paying Clients",
    goal: "₹25K → ₹80K", accent: S.purple, bg: S.purpleBg,
    milestones: [
      "2–3 Standard packages delivered (₹22K–₹32K each)",
      "1 published LinkedIn case study with results",
      "Posting 2× per week on LinkedIn for organic inbound",
      "First monthly retainer client signed (₹15K–₹20K)",
      "Delivery time optimized to 4–5 days per project",
    ],
  },
  {
    phase: "Phase 3", weeks: "Weeks 9–12", title: "Systematize & Scale",
    goal: "₹80K → ₹1.5L", accent: S.green, bg: S.greenBg,
    milestones: [
      "5+ portfolio projects, 2+ detailed case studies",
      "2 active monthly retainer clients simultaneously",
      "Referral system live: 10% fee for every new client referral",
      "Delivery compressed to 3–4 days with reusable templates",
      "Month 3 revenue ≥ ₹1,00,000 achieved",
    ],
  },
];

const pricingTiers = [
  {
    name: "Starter", price: "₹12,000 – ₹18,000", time: "3–4 days",
    ideal: "Coaches, solo consultants", accent: S.sub, bg: "#1f1b14",
    features: ["1-page AI landing page", "3–4 sections", "AI-generated copy", "Mobile responsive", "Contact form", "1 revision round", "Vercel deployment"],
  },
  {
    name: "Standard", price: "₹22,000 – ₹32,000", time: "5–6 days",
    ideal: "SMBs, local businesses", accent: S.accent, bg: S.accentBg, recommended: true,
    features: ["5–7 sections", "AI copy + CTA optimization", "Scroll animations", "Basic SEO setup", "Google Analytics 4", "WhatsApp chat widget", "3 revision rounds", "30-day support"],
  },
  {
    name: "Premium", price: "₹40,000 – ₹55,000", time: "7–10 days",
    ideal: "D2C brands, startups", accent: S.purple, bg: S.purpleBg,
    features: ["Full page + blog", "AI content system setup", "CMS via Sanity.io", "Email capture integration", "A/B test setup", "5 revision rounds", "Custom animations", "60-day support"],
  },
  {
    name: "Retainer", price: "₹15,000 – ₹25,000/mo", time: "Ongoing",
    ideal: "Growth-stage clients", accent: S.green, bg: S.greenBg,
    features: ["2 page updates per month", "AI copy refresh", "Performance reports", "Priority support", "A/B test suggestions", "SEO tweaks monthly"],
  },
];

const techStack = [
  {
    cat: "AI & Content Generation", accent: S.accent,
    items: [
      { name: "Claude API", tag: "Core", note: "Generate headlines, copy, CTAs, and FAQs from your client intake form — your unfair advantage" },
      { name: "v0.dev", tag: "Core", note: "Scaffold responsive UI components with AI prompts — paste into your HTML templates instantly" },
      { name: "Cursor IDE", tag: "Core", note: "AI-assisted code editor — 2–3× faster than VS Code alone, especially for HTML/CSS/JS work" },
    ],
  },
  {
    cat: "Frontend Development", accent: S.purple,
    items: [
      { name: "HTML / CSS / JS", tag: "Start Now", note: "Your current skillset — start delivering client projects with this from Day 1" },
      { name: "Tailwind CSS", tag: "Week 2", note: "Learn in 3–5 days — speeds up styling dramatically, integrates perfectly with v0.dev output" },
      { name: "Next.js", tag: "Week 8+", note: "Graduate here for Premium projects needing CMS, blog, and server-side features" },
    ],
  },
  {
    cat: "Hosting & Deployment", accent: S.green,
    items: [
      { name: "Vercel", tag: "Core", note: "Free tier, instant GitHub deploys, auto HTTPS, global CDN — your primary hosting platform" },
      { name: "GitHub", tag: "Core", note: "Version control + Vercel auto-deploy on every push — set up once, use for every project" },
      { name: "Namecheap / GoDaddy", tag: "Core", note: "Domain registration for clients — ₹800–₹1,500/year for .com; upsell this as a service" },
    ],
  },
  {
    cat: "Business Operations", accent: S.sky,
    items: [
      { name: "Notion", tag: "Core", note: "Client tracker, project board, meeting notes, and your template library — all in one free workspace" },
      { name: "Zoho Invoice", tag: "Core", note: "GST-compliant invoicing, payment links, and expense tracking — free tier is more than enough" },
      { name: "Formspree", tag: "Core", note: "Free form backend for contact forms on client landing pages — no server or backend needed" },
    ],
  },
];

const TEMPLATES = {
  proposal: { label: "Proposal", text: "FREELANCE PROJECT PROPOSAL\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nTo: [Client Name / Business Name]\nFrom: [Your Full Name]\nDate: [DD/MM/YYYY]\nProject: AI-Enhanced Landing Page for [Business Name]\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nUNDERSTANDING YOUR GOAL\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n[2–3 sentences: what the client wants, why it matters, and what success looks like for their business. Personalize this section for every proposal — never copy-paste it.]\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nSCOPE OF WORK\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n✓ [X]-section landing page (AI-generated copy, mobile-first)\n✓ Sections: Hero · About · Services · Testimonials · FAQ · Contact\n✓ AI-optimized headlines and call-to-action copy\n✓ Contact form with email notifications\n✓ Google Analytics 4 integration\n✓ [X] rounds of revisions included\n✓ Deployed live on your domain\n✓ Source files handed over upon full payment\n\nNOT INCLUDED: Backend/app development, e-commerce, database.\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nINVESTMENT\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nPackage: Standard AI Landing Page\nTotal: ₹[XX,000] (+ 18% GST if applicable)\n\nPayment Schedule:\n  → 50% advance before work begins: ₹[XX,000]\n  → 50% on final delivery: ₹[XX,000]\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nTIMELINE\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nDay 1: Project kickoff + intake form review\nDay 2: AI copy generation + wireframe\nDay 3–4: Design & development\nDay 5: Review link shared with you\nDay 6–7: Revisions (if needed)\nDay [X]: Final delivery & live deployment\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nNEXT STEPS\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n1. Reply to approve this proposal\n2. I will send the advance payment link\n3. Work begins within 24 hours of payment confirmed\n\n[Your Name] | +91 [XXXXXXXXXX] | [your@email.com]\n[Portfolio URL]" },
  contract: { label: "Contract", text: "FREELANCE WEB DESIGN AGREEMENT\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nCLIENT: [Full Name / Business Name], [City]\nFREELANCER: [Your Full Name], Coimbatore, Tamil Nadu\nPROJECT: AI Landing Page for [Business Name]\nDATE: [DD/MM/YYYY]\nVALUE: ₹[XX,000]\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n1. DELIVERABLES\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n[Copy your proposal scope verbatim here. Be specific: list every section, page, and integration included.]\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n2. PAYMENT TERMS\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n• 50% advance (₹[XX,000]) — due before work begins\n• 50% balance (₹[XX,000]) — due on final delivery\n• Late payments attract 2% per week after 7-day grace\n• Accepted via: UPI / Bank Transfer / Razorpay\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n3. REVISIONS\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n• [X] revision rounds included in this contract\n• Additional revisions: ₹2,000 per round\n• New features or sections: quoted separately\n• Revision requests only valid within 7 days of delivery\n\nClient Signature: __________________ Date: _________\nFreelancer Signature: ______________ Date: _________" },
  invoice: { label: "Invoice", text: "INVOICE\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nFROM:\n[Your Full Name]\nCoimbatore, Tamil Nadu – [PIN Code]\nPhone: +91 [XXXXXXXXXX]\nEmail: [your@email.com]\nPAN: [Your PAN Number]\nGSTIN: [Your GSTIN — only if GST registered]\n\nTO:\n[Client Name / Business Name]\n[Client City, State — PIN]\n[Client GSTIN — if applicable for B2B]\n\nInvoice No: INV-2024-001\nInvoice Date: [DD/MM/YYYY]\nDue Date: [DD/MM/YYYY + 7 days]\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nDESCRIPTION AMOUNT\n──────────────────────────────────────────\nAI Landing Page — Standard Package ₹XX,000\n(as per proposal dated [DD/MM/YYYY])\n\nLess: Advance payment received -₹XX,000\n──────────────────────────────────────────\nSubtotal ₹XX,000\nCGST @ 9% (if GST registered) ₹X,XXX\nSGST @ 9% (if GST registered) ₹X,XXX\n──────────────────────────────────────────\nTOTAL DUE ₹XX,XXX\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nPAYMENT DETAILS:\nUPI ID: [yourname@upi]\nBank: [Bank Name]\nA/C No: [Account Number]\nIFSC: [XXXXXXXXX]\n\nPlease reference Invoice No. in your payment remarks.\n\nThank you for your business!" },
  intake: { label: "Intake Form", text: "CLIENT INTAKE FORM\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nAI Landing Page Project\nPlease complete this before project kickoff.\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nBUSINESS BASICS\n───────────────\n1. Business name:\n2. Industry / niche:\n3. City / area served:\n4. Years in business:\n\nYOUR OFFER\n──────────\n5. Main product or service:\n6. Starting price / price range for customers:\n7. What makes you different from competitors?\n\nYOUR CUSTOMER\n─────────────\n8. Describe your ideal customer in 2–3 sentences:\n9. The ONE action you want visitors to take on this page:\n   [ ] Call / WhatsApp you\n   [ ] Fill a contact form\n   [ ] Book a free consultation\n   [ ] Buy a product directly\n   [ ] Download a freebie / lead magnet\n\nDESIGN PREFERENCES\n──────────────────\n10. Do you have existing branding?\n11. Share 2–3 websites you like\n12. Preferred tone for the page:\n    [ ] Professional\n    [ ] Friendly\n    [ ] Bold\n    [ ] Minimal / Premium\n\nCONTENT\n───────\n13. Do you have existing copy?\n14. Do you have product/service photos?\n15. Do you have testimonials or reviews?\n\nTECHNICAL DETAILS\n─────────────────\n16. Do you have a domain name?\n17. Specific features needed?\n\nPROJECT DETAILS\n───────────────\n18. Budget range:\n    [ ] ₹12K–₹18K (Starter)\n    [ ] ₹22K–₹32K (Standard)\n    [ ] ₹40K–₹55K (Premium)\n\n19. Ideal launch date:\n20. Anything else I should know?" },
};

const riskSections = [
  {
    title: "Business Registration", accent: S.accent,
    items: [
      "Register as Sole Proprietor via MSME Udyam portal — free, online, takes 10 minutes",
      "PAN card is mandatory for all freelance income — link it to your business bank account",
      "Open a dedicated current or savings account exclusively for business income",
      "Keep all invoices, receipts, and contracts organized and stored for at least 7 years",
    ],
  },
  {
    title: "GST & Income Tax", accent: S.purple,
    items: [
      "GST registration required only if annual turnover exceeds ₹20 lakh (services threshold)",
      "At ₹1.5L/month (~₹18L/year), you are near the threshold — register proactively to avoid penalties",
      "File ITR-4 under Presumptive Taxation Scheme — simplest option for solo freelancers in India",
      "Set aside 25–30% of every payment for advance tax — pay quarterly on Jun 15, Sep 15, Dec 15, Mar 15",
      "Use ClearTax or Zoho Books to simplify returns — both have free-to-low-cost tiers",
    ],
  },
  {
    title: "Contracts & Intellectual Property", accent: S.green,
    items: [
      "Use a written contract for every project — no exceptions, including friends and referrals",
      "State explicitly: IP transfer happens only after full and final payment is received",
      "Retain portfolio rights (right to publicly display the work) in every contract",
      "AI-generated content is treated as client property once paid — document this in writing",
      "Use only royalty-free images (Unsplash, Pexels) or properly licensed assets on client sites",
    ],
  },
  {
    title: "Dispute Prevention", accent: S.red,
    items: [
      "50% advance protects you from non-payment if a client disappears or cancels mid-project",
      "Document all feedback and requested changes in writing — WhatsApp messages are valid evidence",
      "Define 'revision' precisely in your contract: minor text edits ≠ full design overhaul",
      "For non-payment after delivery: send formal email, then registered-post legal notice",
      "Disputes under ₹50K: Consumer Forum or Lok Adalat are accessible, free, and surprisingly effective",
    ],
  },
];

const TABS = [
  { id: "blueprint", label: "Blueprint"     },
  { id: "mvp",       label: "4-Wk MVP"     },
  { id: "growth",    label: "12-Wk Growth"  },
  { id: "pricing",   label: "Pricing"       },
  { id: "tech",      label: "Tech Stack"    },
  { id: "templates", label: "Templates"     },
  { id: "risk",      label: "Risk & Legal"  },
];

export default function App() {
  const [tab,     setTab]     = useState("blueprint");
  const [checks,  setChecks]  = useState({});
  const [tmpl,    setTmpl]    = useState("proposal");
  const [copied,  setCopied]  = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel  = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap";
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch(_){} };
  }, []);

  const toggle = (id) => setChecks((p) => ({ ...p, [id]: !p[id] }));

  const allTasks   = mvpData.flatMap((w) => w.tasks);
  const doneCount  = allTasks.filter((t) => checks[t.id]).length;
  const pct        = Math.round((doneCount / allTasks.length) * 100);

  const copyTemplate = () => {
    navigator.clipboard.writeText(TEMPLATES[tmpl].text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const card  = (extra = {}) => ({ background: S.card, border: `1px solid ${S.border}`, borderRadius: 12, padding: "1.25rem 1.5rem", ...extra });
  const label = (c = S.sub)  => ({ fontSize: 11, fontWeight: 600, letterSpacing: "0.09em", textTransform: "uppercase", color: c, fontFamily: ff.body, margin: 0 });
  const body  = (extra = {}) => ({ fontFamily: ff.body, fontSize: 13.5, color: S.sub, lineHeight: 1.65, ...extra });

  const Pill = ({ text, color }) => (
    <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", padding: "2px 8px", borderRadius: 4, background: color + "28", color, fontFamily: ff.body }}>
      {text}
    </span>
  );

  const Divider = ({ my = 16 }) => <div style={{ height: 1, background: S.border, margin: `${my}px 0` }} />;

  const Stat = ({ value, label: lbl, color = S.accent }) => (
    <div style={{ textAlign: "center", background: S.cardAlt, border: `1px solid ${S.border}`, borderRadius: 10, padding: "0.75rem 1.1rem" }}>
      <div style={{ fontSize: 20, fontWeight: 700, color, fontFamily: ff.body }}>{value}</div>
      <div style={{ fontSize: 11, color: S.sub, marginTop: 3, fontFamily: ff.body }}>{lbl}</div>
    </div>
  );

  return (
    <div style={{ background: S.bg, minHeight: "100vh", fontFamily: ff.body, color: S.text }}>
      <div style={{ borderBottom: `1px solid ${S.border}`, padding: "1.75rem 2rem 0" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.5rem", gap: 16 }}>
            <div>
              <p style={label(S.accent)}>Solo Freelance AI Web Service · India</p>
              <h1 style={{ fontFamily: ff.heading, fontSize: 34, fontWeight: 700, color: S.text, margin: "8px 0 6px", lineHeight: 1.2 }}>Your Full Launch Playbook</h1>
              <p style={body({ marginTop: 0 })}>AI-Generated Landing Pages · Intermediate Dev · Target: ₹80K–₹1.5L/month</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
              <Stat value="₹22K"   label="Avg. project"   color={S.accent}  />
              <Stat value="5 days" label="Delivery time"  color={S.green}   />
              <Stat value="₹1.5L"  label="6-month target" color={S.purple}  />
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 0 }}>
            {TABS.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{ padding: "0.6rem 1.1rem", border: "none", borderRadius: "8px 8px 0 0", cursor: "pointer",
                  fontSize: 13, fontWeight: 500, fontFamily: ff.body, whiteSpace: "nowrap", transition: "all 0.15s",
                  background: tab === t.id ? S.accent : "transparent",
                  color:      tab === t.id ? "#0e0c09" : S.sub,
                }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem" }}>
        {tab === "blueprint" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={card()}><p style={label()}>Your Niche</p><h2 style={{ fontFamily: ff.heading, fontSize: 22, fontWeight: 600, color: S.text, margin: "8px 0 10px" }}>AI Landing Pages for Indian SMBs</h2><p style={body()}>Target: coaches, consultants, local businesses, and early D2C brands who need professional, conversion-focused web presence fast — without agency pricing or timelines.</p></div>
              <div style={card({ borderLeft: `3px solid ${S.accent}` })}><p style={label()}>Value Proposition</p><p style={{ fontFamily: ff.heading, fontSize: 21, fontStyle: "italic", color: S.accent, margin: "10px 0 10px", lineHeight: 1.3 }}>"A high-converting landing page in 5 days — not 5 weeks."</p><p style={body()}>AI-powered speed, human-crafted quality, priced for Indian businesses.</p></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
              {[{ lbl: "Primary Revenue", val: "Project-Based", note: "₹12K–₹55K per site", color: S.accent }, { lbl: "Secondary Revenue", val: "Monthly Retainer", note: "₹15K–₹25K/month", color: S.green }, { lbl: "Bonus Revenue", val: "Referral Fees", note: "10% of project value", color: S.purple }].map((item) => (<div key={item.lbl} style={card({ textAlign: "center" })}><p style={label()}>{item.lbl}</p><div style={{ fontSize: 19, fontWeight: 600, color: item.color, margin: "8px 0 4px", fontFamily: ff.body }}>{item.val}</div><div style={body({ fontSize: 12 })}>{item.note}</div></div>))}
            </div>
          </div>
        )}

        {tab === "mvp" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={card()}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}><p style={label()}>MVP Checklist Progress</p><span style={{ fontSize: 13, fontWeight: 600, color: S.accent, fontFamily: ff.body }}>{doneCount} / {allTasks.length} tasks · {pct}%</span></div><div style={{ height: 6, background: S.faint, borderRadius: 3 }}><div style={{ height: 6, borderRadius: 3, background: pct === 100 ? S.green : S.accent, width: `${pct}%`, transition: "width 0.3s ease" }} /></div></div>
            {mvpData.map((week) => {
              const weekDone = week.tasks.filter((t) => checks[t.id]).length;
              return (
                <div key={week.week} style={card({ borderTop: `3px solid ${week.accent}` })}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div style={{ width: 38, height: 38, borderRadius: 8, background: week.bg, border: `1.5px solid ${week.accent}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: week.accent, flexShrink: 0, fontFamily: ff.body }}>W{week.week.replace("Week ", "")}</div>
                    <div><div style={{ fontSize: 16, fontWeight: 600, color: S.text, fontFamily: ff.body }}>{week.week}</div><div style={{ fontSize: 12, color: week.accent, fontFamily: ff.body }}>{week.title}</div></div>
                    <div style={{ marginLeft: "auto", fontSize: 12, color: S.sub, fontFamily: ff.body }}>{weekDone}/{week.tasks.length} complete</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {week.tasks.map((task) => (
                      <div key={task.id} onClick={() => toggle(task.id)} style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", padding: "0.55rem 0.75rem", borderRadius: 7, background: checks[task.id] ? week.bg : "transparent", transition: "background 0.15s" }}>
                        <div style={{ width: 18, height: 18, borderRadius: 4, flexShrink: 0, marginTop: 1, transition: "all 0.15s", border: `1.5px solid ${checks[task.id] ? week.accent : S.faint}`, background: checks[task.id] ? week.accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {checks[task.id] && <span style={{ color: "#0e0c09", fontSize: 11, fontWeight: 800, lineHeight: 1 }}>✓</span>}
                        </div>
                        <span style={{ fontFamily: ff.body, fontSize: 13.5, lineHeight: 1.5, color: checks[task.id] ? S.sub : S.text, textDecoration: checks[task.id] ? "line-through" : "none" }}>{task.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "growth" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
              {growthPhases.map((ph) => (
                <div key={ph.phase} style={card({ borderTop: `3px solid ${ph.accent}` })}>
                  <Pill text={ph.phase} color={ph.accent} />
                  <div style={{ fontSize: 12, color: S.sub, marginTop: 6, fontFamily: ff.body }}>{ph.weeks}</div>
                  <div style={{ fontSize: 17, fontWeight: 600, color: S.text, margin: "4px 0 2px", fontFamily: ff.body }}>{ph.title}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: ph.accent, marginBottom: 14, fontFamily: ff.body }}>{ph.goal}</div>
                  <Divider my={12} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {ph.milestones.map((m, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <span style={{ color: ph.accent, fontSize: 12, flexShrink: 0, marginTop: 2 }}>→</span>
                        <span style={body({ fontSize: 12 })}>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div style={card()}><p style={label()}>Projected Revenue Trajectory (12 Weeks)</p><div style={{ height: 230, marginTop: 20 }}><ResponsiveContainer width="100%" height="100%"><AreaChart data={revenueData} margin={{ top: 10, right: 16, bottom: 0, left: 8 }}><defs><linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={S.accent} stopOpacity={0.3} /><stop offset="95%" stopColor={S.accent} stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke={S.border} /><XAxis dataKey="wk" tick={{ fill: S.sub, fontSize: 12, fontFamily: ff.body }} axisLine={false} tickLine={false} /><YAxis tickFormatter={fmtRev} tick={{ fill: S.sub, fontSize: 11, fontFamily: ff.body }} axisLine={false} tickLine={false} width={52} /><Tooltip formatter={(v) => [`₹${v.toLocaleString("en-IN")}`, "Revenue"]} contentStyle={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: 8, color: S.text, fontFamily: ff.body, fontSize: 13 }} /><Area type="monotone" dataKey="rev" stroke={S.accent} strokeWidth={2.5} fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: S.accent }} /></AreaChart></ResponsiveContainer></div></div>
          </div>
        )}

        {tab === "pricing" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {pricingTiers.map((tier) => (
                <div key={tier.name} style={card({ borderTop: `3px solid ${tier.accent}`, position: "relative" })}>
                  {tier.recommended && <div style={{ position: "absolute", top: 14, right: 14, background: S.accent, color: "#0e0c09", fontSize: 10, fontWeight: 800, padding: "3px 9px", borderRadius: 4, letterSpacing: "0.06em", fontFamily: ff.body }}>BEST START</div>}
                  <Pill text={tier.name} color={tier.accent} />
                  <div style={{ fontSize: 23, fontWeight: 700, color: S.text, margin: "8px 0 2px", fontFamily: ff.body }}>{tier.price}</div>
                  <div style={{ fontSize: 12, color: S.sub, fontFamily: ff.body }}>Delivery: {tier.time} · Best for: {tier.ideal}</div>
                  <Divider my={12} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {tier.features.map((f) => (
                      <div key={f} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ color: tier.accent, fontSize: 13, flexShrink: 0 }}>✓</span>
                        <span style={body({ fontSize: 12 })}>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "tech" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {techStack.map((cat) => (
              <div key={cat.cat} style={card()}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                  <div style={{ width: 3, height: 20, background: cat.accent, borderRadius: 2 }} />
                  <p style={label(cat.accent)}>{cat.cat}</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {cat.items.map((item) => (
                    <div key={item.name} style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 16, alignItems: "center", background: S.cardAlt, border: `1px solid ${S.border}`, borderRadius: 8, padding: "0.875rem 1rem" }}>
                      <div><div style={{ fontSize: 14, fontWeight: 600, color: S.text, fontFamily: ff.body, marginBottom: 4 }}>{item.name}</div><Pill text={item.tag} color={cat.accent} /></div>
                      <span style={body({ fontSize: 12.5 })}>{item.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "templates" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              {Object.entries(TEMPLATES).map(([key, val]) => (
                <button key={key} onClick={() => setTmpl(key)} style={{ padding: "0.5rem 1.1rem", borderRadius: 6, cursor: "pointer", fontSize: 13, fontWeight: 500, fontFamily: ff.body, transition: "all 0.15s", border: `1px solid ${tmpl === key ? S.accent : S.border}`, background: tmpl === key ? S.accentBg : "transparent", color: tmpl === key ? S.accent : S.sub }}>
                  {val.label}
                </button>
              ))}
              <button onClick={copyTemplate} style={{ marginLeft: "auto", padding: "0.5rem 1.2rem", borderRadius: 6, cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: ff.body, transition: "all 0.2s", border: `1px solid ${S.accent}`, background: copied ? S.accent : "transparent", color: copied ? "#0e0c09" : S.accent }}>
                {copied ? "✓ Copied!" : "Copy Template"}
              </button>
            </div>
            <div style={card({ padding: "1.25rem" })}><p style={{ ...label(), marginBottom: 14 }}>{TEMPLATES[tmpl].label} Template</p><div style={{ background: "#111009", border: `1px solid ${S.border}`, borderRadius: 8, padding: "1.25rem", maxHeight: 540, overflowY: "auto" }}><pre style={{ margin: 0, fontFamily: ff.mono, fontSize: 12.5, color: S.mono, lineHeight: 1.75, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{TEMPLATES[tmpl].text}</pre></div></div>
          </div>
        )}

        {tab === "risk" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {riskSections.map((sec) => (
                <div key={sec.title} style={card()}><div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}><div style={{ width: 3, height: 18, background: sec.accent, borderRadius: 2 }} /><p style={label(sec.accent)}>{sec.title}</p></div><div style={{ display: "flex", flexDirection: "column", gap: 10 }}>{sec.items.map((item, i) => (<div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}><span style={{ color: sec.accent, fontSize: 13, flexShrink: 0, marginTop: 1.5 }}>◆</span><span style={body({ fontSize: 12.5 })}>{item}</span></div>))}</div></div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
