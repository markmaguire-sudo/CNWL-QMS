import React, { useState } from 'react';
import { ArrowRight, AlertTriangle, CheckCircle2, Compass } from 'lucide-react';
import {
  CNWL_SERVICES,
  QMS_ELEMENT_ORDER,
  QMS_ELEMENTS,
  SERVICE_DEVELOPMENT_PILLARS,
} from '../data/qmsData';
import { NavSection, QmsDisciplineId, WorkspaceTemplateTab } from '../types/qms';

interface OverviewSectionProps {
  onNavigate: (section: NavSection) => void;
  onOpenTemplate: (tab: WorkspaceTemplateTab) => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  onNavigate,
  onOpenTemplate,
}) => {
  const [selectedElement, setSelectedElement] = useState<QmsDisciplineId>('planning');
  const activeData = QMS_ELEMENTS[selectedElement];

  const handleCycleKeyDown = (
    e: React.KeyboardEvent,
    currentId: QmsDisciplineId
  ) => {
    const idx = QMS_ELEMENT_ORDER.indexOf(currentId);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedElement(QMS_ELEMENT_ORDER[(idx + 1) % QMS_ELEMENT_ORDER.length]);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedElement(
        QMS_ELEMENT_ORDER[
          (idx - 1 + QMS_ELEMENT_ORDER.length) % QMS_ELEMENT_ORDER.length
        ]
      );
    }
  };

  return (
    <div className="space-y-16 lg:space-y-20">
      {/* Editorial Hero Banner */}
      <section className="bg-[#0F3D3E] text-[#FAF6EF] rounded-xl overflow-hidden border border-[#0A2B2C]">
        <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="font-mono text-xs tracking-wider text-[#C8D8D8]">
                Central and North West London NHS Foundation Trust · Achieving Clinical Excellence (ACE)
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] text-[#FAF6EF]">
                Using our Quality Management System to support local service development
              </h1>
              <p className="text-base sm:text-lg text-[#E2ECEB] max-w-2xl leading-relaxed">
                A practical hub for wards, clinics, community teams, and specialist services on keeping everyday care dependable while creating the headroom to make services better.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('diagnostic')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FAF6EF] text-[#0F3D3E] font-medium text-sm rounded-md hover:bg-[#F3ECE0] transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Which QMS response fits?</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenTemplate('plan')}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#FAF6EF]/35 text-[#FAF6EF] font-medium text-sm rounded-md hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>Build a local QMS plan</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#0A2B2C]/70 border border-white/12 rounded-lg p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#C8D8D8]">In plain terms</p>
              <h2 className="font-serif text-xl font-medium text-[#FAF6EF] leading-snug">
                A working QMS gives every team four essential things:
              </h2>
              <ol className="space-y-2.5 text-sm text-[#E2ECEB] leading-relaxed">
                <li className="flex gap-2.5">
                  <span className="font-mono text-[#E0B15C] tabular-nums shrink-0">01.</span>
                  <span>A shared view of what good care looks like.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono text-[#E0B15C] tabular-nums shrink-0">02.</span>
                  <span>A reliable way to keep daily operations on track.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono text-[#E0B15C] tabular-nums shrink-0">03.</span>
                  <span>A disciplined method for fixing recurring problems.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono text-[#E0B15C] tabular-nums shrink-0">04.</span>
                  <span>An honest check that standards are genuinely being met.</span>
                </li>
              </ol>
            </div>
            <p className="text-xs italic font-serif text-[#C8D8D8] border-t border-white/12 pt-3">
              “A Quality Management System is not extra paperwork. It is how local teams keep everyday care dependable.”
            </p>
          </div>
        </div>
      </section>

      {/* Why QMS Matters Locally — Editorial Two-Column Narrative */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-4">
          <p className="font-mono text-xs text-[#A3421E]">01 · Foundations</p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D3E]">
            Why a Quality Management System matters locally
          </h2>
          <p className="text-base sm:text-lg text-[#182328] leading-relaxed font-medium">
            Across the NHS, teams rarely suffer from a shortage of commitment or improvement ideas. The real challenge is keeping day-to-day care reliable while adapting to rising demand, changing pathways, and financial pressure.
          </p>
          <p className="editorial-dropcap text-[15px] sm:text-base text-[#43535A] leading-relaxed">
            When services rely on individual goodwill or reactive problem-solving to hold things together, good practice becomes fragile. Staff spend their energy firefighting rather than developing their service, and improvements fade the moment key people move on or pressure spikes.
          </p>
          <p className="text-[15px] sm:text-base text-[#43535A] leading-relaxed">
            Within CNWL, embedding a QMS sits alongside <strong className="font-semibold text-[#182328]">Achieving Clinical Excellence (ACE)</strong>. It is not an additional administrative layer or a separate programme run by a central office; it helps local teams move away from isolated improvement projects towards a calm, repeatable rhythm of planning, daily control, disciplined improvement, and honest assurance.
          </p>
        </div>

        <aside className="lg:col-span-5 bg-white border border-[#DDD3C2] rounded-xl p-6 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-[#43535A]">Built for every CNWL setting</p>
            <h3 className="font-serif text-xl font-semibold text-[#182328]">
              One habit, adapted to local scale
            </h3>
            <p className="text-sm text-[#43535A] leading-relaxed">
              Whether your team runs an inpatient ward, a neighbourhood clinic, or a specialist pathway, the same four QMS elements scale to fit your workload.
            </p>
          </div>
          <div className="border-t border-[#DDD3C2] pt-4">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#182328]">
              {CNWL_SERVICES.map((service) => (
                <li key={service} className="flex items-start gap-2">
                  <span className="font-mono text-xs text-[#0F3D3E] mt-0.5" aria-hidden="true">
                    —
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Interactive Four QMS Elements Explorer */}
      <section aria-labelledby="qms-cycle-heading" className="space-y-8">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-[#A3421E]">02 · The Framework</p>
          <h2
            id="qms-cycle-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D3E]"
          >
            The four elements of a Quality Management System
          </h2>
          <p className="text-base text-[#43535A] leading-relaxed">
            Local development works best when Quality Planning, Quality Control, Quality Improvement, and Quality Assurance are kept in balance rather than treated as separate activities owned by different teams. Select any segment below to inspect its role.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Interactive Cycle Diagram + Discipline Selector */}
          <div className="lg:col-span-5 bg-white border border-[#DDD3C2] rounded-xl p-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col items-center justify-center py-2">
              <svg
                viewBox="0 0 360 360"
                className="w-full max-w-[320px] h-auto select-none"
                role="group"
                aria-label="Interactive Quality Management System four-element cycle diagram"
              >
                <defs>
                  <marker
                    id="cycle-arrow"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#43535A" />
                  </marker>
                </defs>

                {/* Soft archival backing circle */}
                <circle cx="180" cy="180" r="158" fill="#FAF6EF" stroke="#DDD3C2" strokeWidth="1" />

                {/* Quadrant 1: Top-Left — Quality Planning (#0F3D3E) */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="01 Quality Planning"
                  aria-pressed={selectedElement === 'planning'}
                  onClick={() => setSelectedElement('planning')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedElement('planning');
                    } else {
                      handleCycleKeyDown(e, 'planning');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <path
                    d="M 174 36 A 144 144 0 0 0 36 174 L 98 174 A 82 82 0 0 1 174 98 Z"
                    fill="#0F3D3E"
                    opacity={selectedElement === 'planning' ? 1 : 0.72}
                    stroke={selectedElement === 'planning' ? '#182328' : '#FAF6EF'}
                    strokeWidth={selectedElement === 'planning' ? 3 : 2}
                    className="transition-opacity duration-150 hover:opacity-95"
                  />
                  <text
                    x="110"
                    y="104"
                    textAnchor="middle"
                    fill="#FAF6EF"
                    className="font-mono text-[11px] font-semibold pointer-events-none"
                  >
                    01
                  </text>
                  <text
                    x="110"
                    y="122"
                    textAnchor="middle"
                    fill="#FAF6EF"
                    className="font-sans text-[13px] font-semibold pointer-events-none"
                  >
                    Planning
                  </text>
                </g>

                {/* Quadrant 2: Top-Right — Quality Control (#C85A32) */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="02 Quality Control"
                  aria-pressed={selectedElement === 'control'}
                  onClick={() => setSelectedElement('control')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedElement('control');
                    } else {
                      handleCycleKeyDown(e, 'control');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <path
                    d="M 186 36 A 144 144 0 0 1 324 174 L 262 174 A 82 82 0 0 0 186 98 Z"
                    fill="#C85A32"
                    opacity={selectedElement === 'control' ? 1 : 0.72}
                    stroke={selectedElement === 'control' ? '#182328' : '#FAF6EF'}
                    strokeWidth={selectedElement === 'control' ? 3 : 2}
                    className="transition-opacity duration-150 hover:opacity-95"
                  />
                  <text
                    x="250"
                    y="104"
                    textAnchor="middle"
                    fill="#FAF6EF"
                    className="font-mono text-[11px] font-semibold pointer-events-none"
                  >
                    02
                  </text>
                  <text
                    x="250"
                    y="122"
                    textAnchor="middle"
                    fill="#FAF6EF"
                    className="font-sans text-[13px] font-semibold pointer-events-none"
                  >
                    Control
                  </text>
                </g>

                {/* Quadrant 3: Bottom-Right — Quality Improvement (#3D6B52) */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="03 Quality Improvement"
                  aria-pressed={selectedElement === 'improvement'}
                  onClick={() => setSelectedElement('improvement')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedElement('improvement');
                    } else {
                      handleCycleKeyDown(e, 'improvement');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <path
                    d="M 324 186 A 144 144 0 0 1 186 324 L 186 262 A 82 82 0 0 0 262 186 Z"
                    fill="#3D6B52"
                    opacity={selectedElement === 'improvement' ? 1 : 0.72}
                    stroke={selectedElement === 'improvement' ? '#182328' : '#FAF6EF'}
                    strokeWidth={selectedElement === 'improvement' ? 3 : 2}
                    className="transition-opacity duration-150 hover:opacity-95"
                  />
                  <text
                    x="248"
                    y="246"
                    textAnchor="middle"
                    fill="#FAF6EF"
                    className="font-mono text-[11px] font-semibold pointer-events-none"
                  >
                    03
                  </text>
                  <text
                    x="248"
                    y="264"
                    textAnchor="middle"
                    fill="#FAF6EF"
                    className="font-sans text-[12px] font-semibold pointer-events-none"
                  >
                    Improvement
                  </text>
                </g>

                {/* Quadrant 4: Bottom-Left — Quality Assurance (#C88A2B) */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="04 Quality Assurance"
                  aria-pressed={selectedElement === 'assurance'}
                  onClick={() => setSelectedElement('assurance')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedElement('assurance');
                    } else {
                      handleCycleKeyDown(e, 'assurance');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <path
                    d="M 174 324 A 144 144 0 0 1 36 186 L 98 186 A 82 82 0 0 0 174 262 Z"
                    fill="#C88A2B"
                    opacity={selectedElement === 'assurance' ? 1 : 0.72}
                    stroke={selectedElement === 'assurance' ? '#182328' : '#FAF6EF'}
                    strokeWidth={selectedElement === 'assurance' ? 3 : 2}
                    className="transition-opacity duration-150 hover:opacity-95"
                  />
                  <text
                    x="112"
                    y="246"
                    textAnchor="middle"
                    fill="#182328"
                    className="font-mono text-[11px] font-semibold pointer-events-none"
                  >
                    04
                  </text>
                  <text
                    x="112"
                    y="264"
                    textAnchor="middle"
                    fill="#182328"
                    className="font-sans text-[12.5px] font-semibold pointer-events-none"
                  >
                    Assurance
                  </text>
                </g>

                {/* Centre Hub */}
                <circle
                  cx="180"
                  cy="180"
                  r="66"
                  fill="#FFFFFF"
                  stroke="#DDD3C2"
                  strokeWidth="1.5"
                />
                <text
                  x="180"
                  y="172"
                  textAnchor="middle"
                  fill="#0F3D3E"
                  className="font-serif text-[17px] font-semibold"
                >
                  Local QMS
                </text>
                <text
                  x="180"
                  y="192"
                  textAnchor="middle"
                  fill="#43535A"
                  className="font-mono text-[10px]"
                >
                  Continuous cycle
                </text>
              </svg>
            </div>

            {/* Accessible Keyboard-Friendly Selector Buttons */}
            <div
              role="tablist"
              aria-label="Select QMS discipline"
              className="grid grid-cols-2 gap-2"
            >
              {QMS_ELEMENT_ORDER.map((id) => {
                const el = QMS_ELEMENTS[id];
                const isSelected = selectedElement === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedElement(id)}
                    className={`px-3 py-2.5 rounded-md text-left border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#FAF6EF] border-[#0F3D3E] text-[#182328]'
                        : 'bg-white border-[#DDD3C2] text-[#43535A] hover:bg-[#FAF6EF]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-xs font-medium tabular-nums"
                        style={{ color: el.textInkHex }}
                      >
                        {el.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-6 rounded-full"
                        style={{ backgroundColor: el.accentHex }}
                      />
                    </div>
                    <p className="text-sm font-semibold mt-1 whitespace-nowrap truncate">
                      {el.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Structured Detail Panel */}
          <div
            role="tabpanel"
            aria-label={activeData.title}
            className="lg:col-span-7 bg-white border border-[#DDD3C2] rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Top coloured hairline bar mirroring the CNWL booklet */}
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: activeData.accentHex }}
              />
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <p
                    className="font-mono text-xs font-medium"
                    style={{ color: activeData.textInkHex }}
                  >
                    Element {activeData.number} · {activeData.title}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#182328]">
                    {activeData.title}
                  </h3>
                  <p className="text-base text-[#182328] leading-relaxed">
                    {activeData.corePurpose}
                  </p>
                </div>

                <div className="border-t border-[#DDD3C2] pt-5 space-y-3">
                  <h4 className="font-mono text-xs font-semibold text-[#43535A]">
                    Typical local practice
                  </h4>
                  <ul className="space-y-2.5">
                    {activeData.typicalActivities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#43535A] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-1 shrink-0"
                          style={{ color: activeData.textInkHex }}
                          aria-hidden="true"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Practical warning when missing */}
                <div className="bg-[#FAF6EF] border border-[#DDD3C2] rounded-lg p-4 sm:p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#A3421E]">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h4 className="font-mono text-xs font-semibold">
                      What happens when {activeData.title} is missing
                    </h4>
                  </div>
                  <p className="text-sm text-[#182328] leading-relaxed">
                    {activeData.whenMissingWarning}
                  </p>
                </div>

                {/* CNWL quick example */}
                <div className="space-y-1">
                  <p className="font-mono text-xs text-[#43535A]">CNWL example in practice</p>
                  <p className="text-sm text-[#43535A] leading-relaxed">
                    {activeData.cnwlExample}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 sm:px-8 bg-[#F3ECE0]/60 border-t border-[#DDD3C2] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#43535A]">
                Matching local tool: <strong className="text-[#182328]">{activeData.templateLabel}</strong>
              </span>
              <button
                type="button"
                onClick={() => onOpenTemplate(activeData.recommendedTemplate)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3D3E] hover:text-[#0A2B2C] cursor-pointer whitespace-nowrap"
              >
                <span>Open in Workspace</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Core Operational Principle Callout: Stabilise Control Before Improvement */}
        <div className="bg-[#F3ECE0] border border-[#DDD3C2] rounded-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-9 space-y-2">
              <p className="font-mono text-xs font-semibold text-[#A3421E]">
                Core operational principle · Why sequence matters
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#182328]">
                Stabilise Quality Control before launching Quality Improvement
              </h3>
              <p className="text-sm sm:text-[15px] text-[#43535A] leading-relaxed max-w-3xl">
                Many local initiatives stall because teams jump straight into Quality Improvement without establishing basic Quality Control. If a booking routine or shift handover varies every day depending on who is on duty, testing a new intervention on top of that instability rarely lasts. Stabilise the basics first, then improve with confidence.
              </p>
            </div>
            <div className="lg:col-span-3 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('diagnostic')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F3D3E] text-[#FAF6EF] text-sm font-medium rounded-md hover:bg-[#0A2B2C] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Try the Diagnostic</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars: How QMS Supports Local Service Development */}
      <section className="space-y-8">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-[#A3421E]">03 · Local Impact</p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D3E]">
            How QMS supports local service development
          </h2>
          <p className="text-base text-[#43535A] leading-relaxed">
            Local development means strengthening a team’s ability to solve its own problems, adapt to its local population, and make the best use of clinical time and NHS resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_DEVELOPMENT_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="bg-white border border-[#DDD3C2] rounded-xl p-6 sm:p-7 space-y-3"
            >
              <p className="font-mono text-sm font-semibold text-[#A3421E] tabular-nums">
                {pillar.number}
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#182328]">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#43535A] leading-relaxed">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
