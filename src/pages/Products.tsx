import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEOHelmet, HeroSection } from '../components';

export const Products: React.FC = () => {
  // Hash-scroll to the target section is handled globally in Layout.
  return (
    <>
      <SEOHelmet
        title="Our Products — Regulated Platforms & Productivity Tools"
        description="NimbleStride's product portfolio: ClearBind (Insurance), ClearMRM (Banking & Finance, OSFI E-23) and GridWitness (Energy & Infrastructure, OSFI B-15 carbon telemetry), plus productivity tools Cadence (agile delivery) and CustomTask (back-office automation), the ClearBid public-sector bid-compliance tool, Canadian Mortgage Finder, and ConsultLine for immigration consultants. A division of MGR Infotech, Moose Jaw, SK."
        keywords="ClearBind InsurTech, ClearMRM OSFI E-23, GridWitness OSFI B-15, carbon telemetry Canada, Cadence agile, CustomTask automation, ClearBid RFP compliance, Canadian Mortgage Finder, ConsultLine RCIC software, MGR Infotech, NimbleStride products, Canadian software"
        canonicalUrl="https://nimblestride.ca/products"
        path="/products"
      />

      <HeroSection
        eyebrow="Product Portfolio"
        title="Regulated-Industry Platforms & Productivity Tools."
        subtitle="One playbook. Our regulated-industry platforms serve Insurance and Banking & Finance, and our productivity, professional-services, public-sector and consumer-fintech tools give practitioners sharper, faster ways to work."
        primaryCtaLabel="Contact Us"
        primaryCtaTo="/contact"
        secondaryCtaLabel="About NimbleStride"
        secondaryCtaTo="/about"
      />

      {/* ─── PRODUCT 1: ClearBind (Insurance) ─────────────────────────────── */}
      <section id="insurance" className="bg-white py-14 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🛡️</span>
                <div>
                  <div className="eyebrow">Insurance · InsurTech · Live Beta</div>
                  <h2 className="text-body">ClearBind</h2>
                </div>
              </div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                AI-powered submission intelligence for Canadian MGA underwriters and commercial insurance
                brokers. ClearBind processes broker submissions — by email or PDF — extracts every key
                underwriting field, enriches the data with live API sources, and delivers an AI-assisted
                risk view before a human has opened a single attachment.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                The platform has three integrated modules: <strong>ClearBind</strong> for MGA submission
                intake and triage, <strong>CapacityLens</strong> for pipeline health analytics, and{' '}
                <strong>BrokerBridge</strong> for broker-side client intake and carrier submission packaging.
                All modules run on AWS in Canada (ca-central-1), PIPEDA compliant.
              </p>

              <div className="flex gap-4 flex-wrap">
                <Link to="/products/clearbind" className="btn-primary inline-flex items-center gap-2">
                  Full ClearBind Overview
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://clearbind.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  Live Platform
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card p-6 border-l-4 border-teal">
                <h3 className="font-bold text-body mb-3">ClearBind — MGA Submission Intake</h3>
                <ul className="space-y-2 text-sm text-secondary">
                  {[
                    'Email ingestion via Power Automate + direct PDF upload',
                    'AI field extraction with confidence scoring (AWS Bedrock Claude)',
                    'NAICS classification and risk tier assignment',
                    'Google Reviews, adverse media, domain security API enrichment',
                    'Ghost Underwriter · Cyber Scan · Coverage Gap AI tools',
                    'Audit trail and stage-based submission workflow',
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 size={14} className="text-teal flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="card p-5 border-l-4 border-teal/50">
                  <h4 className="font-bold text-body text-sm mb-2">CapacityLens</h4>
                  <p className="text-xs text-secondary">
                    Pipeline health dashboard — submission volume, stage breakdown, class-of-business mix, and time-in-stage metrics.
                  </p>
                </div>
                <div className="card p-5 border-l-4 border-teal/50">
                  <h4 className="font-bold text-body text-sm mb-2">BrokerBridge</h4>
                  <p className="text-xs text-secondary">
                    Broker intake, AI field completion, carrier appetite check, client risk summary, and carrier submission PDF packager.
                  </p>
                </div>
              </div>

              <div className="bg-teal-light border border-teal/20 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-teal">Status: Live Beta</p>
                  <p className="text-xs text-secondary mt-0.5">Available at clearbind.ca · Inviting MGA beta partners</p>
                </div>
                <Link to="/contact" state={{ contactType: 'clearbind' }} className="btn-primary text-sm">
                  Request Access
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUCT 2: ClearMRM (Banking & Finance) ──────────────────────── */}
      <section id="banking-finance" className="bg-surface py-14 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🏦</span>
                <div>
                  <div className="eyebrow text-amber">Banking &amp; Finance · RegTech · Live</div>
                  <h2 className="text-body">ClearMRM</h2>
                </div>
              </div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                AI-powered model risk management platform for Canadian Federally Regulated Financial Institutions
                (FRFIs) — purpose-built for OSFI Guideline E-23 (effective May 1, 2027). 70%+ of Canadian FRFIs
                currently manage their model inventory in Excel spreadsheets. ClearMRM replaces that with a
                structured, auditable, AI-assisted platform in 30 days.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                ClearMRM delivers a complete model inventory, automated Tier 1/2/3 risk rating, 6-state
                validation workflow, vendor/third-party governance, OSFI Examiner Export PDF, and an immutable
                audit trail — all powered by AWS Bedrock Claude in ca-central-1 (PIPEDA compliant). Up to
                97% less cost than IBM OpenPages ($72K vs. $1.2M year-1).
              </p>

              <div className="flex gap-4 flex-wrap">
                <Link to="/products/clearmrm" className="btn-primary inline-flex items-center gap-2">
                  Full ClearMRM Overview
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://clearmrm.nimblestride.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  Live Platform
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card p-6 border-l-4 border-amber">
                <h3 className="font-bold text-body mb-3">Platform Capabilities (Phases 1–4 Live)</h3>
                <ul className="space-y-2 text-sm text-secondary">
                  {[
                    'Model inventory — 15+ fields per model, version history, soft-delete',
                    'Risk Rating Wizard — 8-question, automated Tier 1/2/3 (OSFI s. 3.2)',
                    'Validation Workflow — 6-state machine: requested → closed (s. 3.3)',
                    'Vendor/Third-Party Assessment — OSFI E-23 s. 5 checklist + AI deep dive',
                    'OSFI Examiner Export — 6-page Supervisory Review Package PDF',
                    'Immutable audit trail — PostgreSQL trigger, append-only (s. 4.4)',
                    'AI board reports, smart fill, remediation advisor (AWS Bedrock Claude)',
                    'SSO (SAML 2.0), multi-tenant onboarding, admin panel',
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 size={14} className="text-amber flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                {['🇨🇦 OSFI E-23', '🔒 PIPEDA', '🏦 All FRFIs'].map((f) => (
                  <div key={f} className="bg-amber/10 border border-amber/20 rounded-lg p-3 font-medium text-amber text-xs">
                    {f}
                  </div>
                ))}
              </div>

              <div className="bg-amber/10 border border-amber/20 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-amber">Status: Live — Phases 1–4 Complete</p>
                  <p className="text-xs text-secondary mt-0.5">Available at clearmrm.nimblestride.ca · Inviting pilot FRFIs</p>
                </div>
                <Link to="/contact" state={{ contactType: 'clearmrm' }} className="bg-amber text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-amber-600 transition-colors">
                  Request Access
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUCT 3: GridWitness (Energy & Infrastructure) ─────────────── */}
      <section id="energy-infrastructure" className="bg-white py-14 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">⚡</span>
                <div>
                  <div className="eyebrow text-emerald">Energy &amp; Infrastructure · ESG RegTech · Live</div>
                  <h2 className="text-body">GridWitness</h2>
                </div>
              </div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                Hardware-verified carbon telemetry for Canadian data centres and financial institutions.
                GridWitness seals every power-draw reading into an immutable cryptographic ledger, pulls live
                grid carbon intensity from Alberta's AESO, and generates one-click, examiner-ready PDF evidence
                packages for regulators and auditors.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                Built for OSFI B-15 climate-risk disclosure and Bill C-59 "greenwashing" substantiation, with
                Scope 1 / 2 / 3 accounting, carbon-budget breach alerts, and a Merkle-SHA-256 chain of custody
                written to WORM-locked storage (7-year retention). Runs entirely on Canadian sovereign cloud
                (AWS ca-central-1).
              </p>

              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://www.gridwitness.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Visit gridwitness.ca
                  <ArrowRight size={16} />
                </a>
                <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
                  Talk to Us
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card p-6 border-l-4 border-emerald">
                <h3 className="font-bold text-body mb-3">Platform Capabilities (Production)</h3>
                <ul className="space-y-2 text-sm text-secondary">
                  {[
                    'WORM-sealed telemetry ledger — append-only power/carbon records, oracle-computed',
                    'Live AESO grid carbon intensity + pool price (with other-region panel: BC, ON, QC)',
                    'Scope 1 / 2 / 3 accounting — direct entry, BMS webhook (REST/Modbus/MQTT), AWS cloud carbon',
                    'Carbon-budget engine — tCO₂e ceilings, burn rate, projected-breach date, threshold alerts',
                    'OSFI Evidence Package PDF — 9 sections, B-15 matrix, Bill C-59 safe harbour, ISO 14064-1',
                    'Merkle SHA-256 chain of custody → S3 Object Lock (COMPLIANCE, 7-year retention)',
                    'Incident manager — grid-stress & budget-breach incidents with full audit trail',
                    'Multi-tenant SSO (AWS Cognito), self-serve onboarding, hashed API keys, agent scripts',
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 size={14} className="text-emerald flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                {['🇨🇦 OSFI B-15', '⚖️ Bill C-59', '🔗 WORM Ledger'].map((f) => (
                  <div key={f} className="bg-emerald/10 border border-emerald/20 rounded-lg p-3 font-medium text-emerald text-xs">
                    {f}
                  </div>
                ))}
              </div>

              <div className="bg-emerald/10 border border-emerald/20 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-emerald">Status: Live — Production</p>
                  <p className="text-xs text-secondary mt-0.5">Available at gridwitness.ca · Onboarding data-centre &amp; FRFI pilots</p>
                </div>
                <a href="https://www.gridwitness.ca" target="_blank" rel="noopener noreferrer" className="bg-emerald text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-emerald-600 transition-colors">
                  Open Platform
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TIER DIVIDER: PRODUCTIVITY & AUTOMATION ──────────────────────── */}
      <section className="bg-white pt-8 pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="eyebrow mb-3">Productivity &amp; Automation</div>
          <h2 className="text-body">Tools for the People Who Do the Work</h2>
          <p className="text-secondary max-w-2xl mx-auto mt-4 text-lg">
            Beyond our regulated-industry platforms, we build focused tools sold directly to the practitioner.
          </p>
        </div>
      </section>

      {/* ─── PRODUCT 4: Cadence (Agile Delivery) ──────────────────────────── */}
      <section id="agile-delivery" className="bg-surface py-14 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🧭</span>
                <div>
                  <div className="eyebrow text-blue">Agile Delivery · Productivity · Live</div>
                  <h2 className="text-body">Cadence</h2>
                </div>
              </div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                A personal agile co-pilot that tells each delivery role exactly what to do today — deliverables,
                do's, don'ts, and the gates they own — dated to their sprint or PI, across SAFe, Scrum, Kanban,
                LeSS, Nexus and Scrumban.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                Built for the individual practitioner — 28 roles across 6 frameworks — with a weekday morning
                action-plan email and a knowledge base refreshed weekly from vetted practitioner sources.
                Enterprise tool integration is intentionally out of scope: this is for the person, not the PMO.
              </p>

              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://cadence.nimblestride.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Visit cadence.nimblestride.ca
                  <ArrowRight size={16} />
                </a>
                <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
                  Talk to Us
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card p-6 border-l-4 border-blue">
                <h3 className="font-bold text-body mb-3">What Cadence Does</h3>
                <ul className="space-y-2 text-sm text-secondary">
                  {[
                    'Role- and day-specific playbook — focus, do, avoid, downstream impact',
                    'Dated gate schedule + day explorer for any day of the sprint/PI',
                    'Impediment resolver — blocker → the gate, the fix, the meeting',
                    'Issue registry to track blockers through to resolution',
                    'Team / ART board — ownership, hand-offs, coverage gaps',
                    'Weekday morning action-plan email + 60-second no-signup preview',
                    'Knowledge base auto-refreshed weekly from vetted sources',
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 size={14} className="text-blue flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                {['SAFe · Scrum', 'Kanban · LeSS', 'Nexus · Scrumban'].map((f) => (
                  <div key={f} className="bg-blue/10 border border-blue/20 rounded-lg p-3 font-medium text-blue text-xs">
                    {f}
                  </div>
                ))}
              </div>

              <div className="bg-blue/10 border border-blue/20 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-blue">Status: Live</p>
                  <p className="text-xs text-secondary mt-0.5">30-day free trial, then $49/year · cadence.nimblestride.ca</p>
                </div>
                <a href="https://cadence.nimblestride.ca" target="_blank" rel="noopener noreferrer" className="bg-blue text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-blue/90 transition-colors">
                  Start Free Trial
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUCT 5: CustomTask (Back-office Automation) ────────────────── */}
      <section id="automation" className="bg-white py-14 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">⚙️</span>
                <div>
                  <div className="eyebrow text-green-dark">Back-office Automation · Productivity · Live Demo</div>
                  <h2 className="text-body">CustomTask</h2>
                </div>
              </div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                A general-purpose template-population engine — bring any data (JSON, CSV, PDF invoice, résumé,
                pasted text) and any template (Word, Excel, PDF, HTML), and get back a finished, correctly
                formatted document.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                Born from insurance data-entry, it now spans accounting, HR and logistics — anywhere someone
                copies fields from one place into a form. Claude-powered extraction with an always-on
                rule-based fallback that runs even with no API key, and a REST API for developers.
              </p>

              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://customtask.nimblestride.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Try the Live Demo
                  <ArrowRight size={16} />
                </a>
                <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
                  Talk to Us
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card p-6 border-l-4 border-green-dark">
                <h3 className="font-bold text-body mb-3">What CustomTask Does</h3>
                <ul className="space-y-2 text-sm text-secondary">
                  {[
                    'Upload TXT/HTML/DOCX/XLSX/PDF templates; auto-discovers every placeholder field',
                    'Accepts data as JSON, CSV, DOCX, XLSX, PDF, HTML, or pasted text',
                    'Claude-powered extraction with an always-on rule-based fallback',
                    'Format-faithful output (Word → Word, Excel → Excel) + per-field result table',
                    'Graceful degradation if the AI is unavailable',
                    'Self-contained email/password auth; REST API for programmatic use',
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 size={14} className="text-green-dark flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                {['Word · Excel · PDF', 'AI + rule-based', 'REST API'].map((f) => (
                  <div key={f} className="bg-green-dark/10 border border-green-dark/20 rounded-lg p-3 font-medium text-green-dark text-xs">
                    {f}
                  </div>
                ))}
              </div>

              <div className="bg-green-dark/10 border border-green-dark/20 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-green-dark">Status: Live Demo (MVP v0.1)</p>
                  <p className="text-xs text-secondary mt-0.5">customtask.nimblestride.ca</p>
                </div>
                <a href="https://customtask.nimblestride.ca" target="_blank" rel="noopener noreferrer" className="bg-green-dark text-white px-4 py-2 rounded-md text-sm font-bold hover:opacity-90 transition-opacity">
                  Open Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TIER DIVIDER: PUBLIC SECTOR & CONSUMER ───────────────────────── */}
      <section className="bg-surface pt-10 pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="eyebrow mb-3">Professional Services, Public Sector &amp; Consumer Fintech</div>
          <h2 className="text-body">Platforms Beyond Our Regulated-Industry Core</h2>
          <p className="text-secondary max-w-2xl mx-auto mt-4 text-lg">
            The same repeatable playbook — Canadian regulation meets manual process, solved with AI — extends
            to public-sector procurement and consumer mortgage finance.
          </p>
        </div>
      </section>

      {/* ─── PRODUCT 6: ClearBid (Public Sector) ──────────────────────────── */}
      <section id="clearbid" className="bg-surface py-14 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">📋</span>
                <div>
                  <div className="eyebrow text-indigo">Public Sector · Procurement · Coming Soon</div>
                  <h2 className="text-body">ClearBid</h2>
                </div>
              </div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                A mandatory-criteria compliance shredder for Alberta and Canadian public-sector bids. Upload an
                RFP, ITT, or RFQ and get back a page-cited compliance matrix of every mandatory requirement,
                submission-format rule, and hard deadline — in under 10 minutes instead of a day and a half of
                highlighting PDFs.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                Public bids are pass/fail on mandatory criteria before anyone reads the technical response — a
                single missed "shall" (an insurance minimum, a required certification, a signed form, a page
                limit) is an automatic disqualification at bid opening. ClearBid does one narrow job well: find
                every pass/fail requirement, cite the page, and tell the bidder whether they can actually clear
                it. Built for the small contractors that enterprise proposal software prices out.
              </p>

              <div className="flex gap-4 flex-wrap">
                <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                  Join the Early-Access List
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card p-6 border-l-4 border-indigo">
                <h3 className="font-bold text-body mb-3">What ClearBid Does</h3>
                <ul className="space-y-2 text-sm text-secondary">
                  {[
                    'Extracts every pass/fail "shall / must" mandatory requirement with page citations',
                    'Flags submission-format rules — page limits, required forms, signatures, formatting',
                    'Surfaces hard deadlines and every key date in the document',
                    'Insurance minimums, certifications, and eligibility gates called out explicitly',
                    'Go / No-Go clearance view — can the bidder actually meet each mandatory?',
                    'Human-in-the-loop review against the source PDF before delivery — no fabricated data',
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 size={14} className="text-indigo flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                {['🇨🇦 Public Sector', '⚖️ Pass/Fail Criteria', '📄 Page-Cited'].map((f) => (
                  <div key={f} className="bg-indigo/10 border border-indigo/20 rounded-lg p-3 font-medium text-indigo text-xs">
                    {f}
                  </div>
                ))}
              </div>

              <div className="bg-indigo/10 border border-indigo/20 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-indigo">Status: In Development</p>
                  <p className="text-xs text-secondary mt-0.5">Pre-launch · Early-access list open</p>
                </div>
                <Link to="/contact" className="bg-indigo text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-indigo/90 transition-colors">
                  Get Early Access
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUCT 7: Canadian Mortgage Finder (Consumer Fintech) ───────── */}
      <section id="mortgage-finder" className="bg-white py-14 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🏠</span>
                <div>
                  <div className="eyebrow text-rose">Consumer Fintech · Mortgage Intelligence · Live</div>
                  <h2 className="text-body">Canadian Mortgage Finder</h2>
                </div>
              </div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                An AI-powered mortgage qualification and broker-matching platform for the two most underserved
                segments of the Canadian market — self-employed Canadians (whose T4 income doesn't reflect real
                earnings) and new permanent residents (with no Canadian credit history). Every applicant is
                free; licensed brokers pay a referral fee on closed mortgages.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                Each application runs through an AI intelligence engine that generates 80+ data points — CMHC
                premium, OSFI B-20 stress test, GDS/TDS ratios, amortization scenarios, program eligibility, a
                lender-tier and approval probability — then routes a complete, broker-ready analysis package to
                a matched licensed broker.
              </p>

              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://newincanadamortgage.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Visit newincanadamortgage.ca
                  <ArrowRight size={16} />
                </a>
                <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
                  Broker Partnerships
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card p-6 border-l-4 border-rose">
                <h3 className="font-bold text-body mb-3">What the Platform Does</h3>
                <ul className="space-y-2 text-sm text-secondary">
                  {[
                    'AI intelligence engine — 80–100+ data points per application',
                    'CMHC premium, OSFI B-20 stress test, GDS ratio, amortization & land-transfer tax',
                    'Program eligibility — FTHB Incentive, RRSP HBP, FHSA, newcomer & bank-statement programs',
                    'Claude-generated broker brief, lender strategy, talking points & document checklist',
                    '"Path to Approval" improvement scenarios for applications scoring below 80',
                    'Broker CRM with token-authenticated updates + a live applicant status portal',
                    '90-day automated lead-recovery email sequence',
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 size={14} className="text-rose flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                {['🇨🇦 Self-Employed', '🛬 New Residents', '🤝 Broker Network'].map((f) => (
                  <div key={f} className="bg-rose/10 border border-rose/20 rounded-lg p-3 font-medium text-rose text-xs">
                    {f}
                  </div>
                ))}
              </div>

              <div className="bg-rose/10 border border-rose/20 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-rose">Status: Live</p>
                  <p className="text-xs text-secondary mt-0.5">newincanadamortgage.ca · Onboarding broker partners</p>
                </div>
                <a href="https://newincanadamortgage.ca" target="_blank" rel="noopener noreferrer" className="bg-rose text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-rose/90 transition-colors">
                  Open Platform
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUCT 8: ConsultLine (Professional Services) ───────────────── */}
      <section id="consultline" className="bg-surface py-14 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">📞</span>
                <div>
                  <div className="eyebrow text-purple">Professional Services · Immigration Consultants · Pilot</div>
                  <h2 className="text-body">ConsultLine</h2>
                </div>
              </div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                Phone intake and paid consultations for Canadian immigration consultants. Every call becomes a
                client file: callers accept your consultation terms by text, you get an alert as the free time
                ends, and a secure payment link goes out only when you decide.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                After the call, the transcript becomes an AI intake draft — program interest, status, key facts,
                open questions and documents mentioned — and uploaded documents are checked and summarised, all
                waiting on the client record for the consultant to review.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/products/consultline" className="btn-primary inline-flex items-center gap-2">
                  Explore ConsultLine
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card p-6 border-l-4 border-purple">
                <h3 className="font-bold text-body mb-3">What ConsultLine Does</h3>
                <ul className="space-y-2 text-sm text-secondary">
                  {[
                    'Consultation terms by text — accepted with the client\'s legal name and email',
                    'Every caller matched or created as a client record in your CRM',
                    'Text alert to the consultant as the free consultation time ends',
                    'Payment link by text and email when you choose — paid status recorded automatically',
                    'AI intake draft from the call transcript, ready for review',
                    'Secure document upload with an AI check of each document',
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2 size={14} className="text-purple flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                {['📞 Your Phone Line', '🧾 Terms by Text', '💳 Paid Time'].map((f) => (
                  <div key={f} className="bg-purple/10 border border-purple/20 rounded-lg p-3 font-medium text-purple text-xs">
                    {f}
                  </div>
                ))}
              </div>

              <div className="bg-purple/10 border border-purple/20 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-purple">Status: Pilot</p>
                  <p className="text-xs text-secondary mt-0.5">Demos available · Pilot pricing on request</p>
                </div>
                <Link to="/contact" state={{ contactType: 'consultline' }} className="bg-purple text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-purple/90 transition-colors">
                  Book a Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── COMING NEXT ──────────────────────────────────────────────────── */}
      <section className="bg-navy text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow mb-4">The Roadmap</div>
            <h2 className="text-white">What Comes Next?</h2>
            <p className="text-navy-200 max-w-2xl mx-auto mt-4">
              Our model is repeatable. If a Canadian industry runs on regulated, manual, paper-heavy processes —
              we see a product opportunity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { domain: 'Public-Sector Procurement', idea: 'Expanding ClearBid into a full bid-compliance workspace for Canadian public-sector suppliers', timeline: 'In Development' },
              { domain: 'Healthcare Data', idea: 'PHIPA-compliant AI tools for Canadian health data workflows and clinical documentation', timeline: 'Exploring' },
              { domain: 'Legal Workflows', idea: 'AI-assisted document review and compliance checking for Canadian legal practices', timeline: 'Exploring' },
              { domain: 'Your Industry', idea: "We're actively looking for the next problem worth solving. If you see it, we want to hear from you.", timeline: 'Let\'s Talk' },
            ].map((item) => (
              <div key={item.domain} className="bg-navy-800 rounded-xl p-6">
                <div className="text-teal text-xs font-semibold uppercase tracking-wider mb-2">{item.timeline}</div>
                <h3 className="font-bold text-lg mb-3">{item.domain}</h3>
                <p className="text-navy-300 text-sm leading-relaxed">{item.idea}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Tell Us About a Problem You're Seeing
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
