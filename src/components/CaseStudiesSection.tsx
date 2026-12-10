import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { CASE_STUDIES, QMS_ELEMENTS } from '../data/qmsData';
import { WorkspaceTemplateTab } from '../types/qms';

interface CaseStudiesSectionProps {
  onOpenTemplate: (tab: WorkspaceTemplateTab) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onOpenTemplate,
}) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASE_STUDIES[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [showCompare, setShowCompare] = useState<boolean>(false);

  const activeCase =
    CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? CASE_STUDIES[0];
  const currentStep = activeCase.steps[activeStepIndex];
  const currentDiscipline = QMS_ELEMENTS[currentStep.discipline];

  const handleCaseSwitch = (caseId: string) => {
    setSelectedCaseId(caseId);
    setActiveStepIndex(0);
    setShowCompare(false);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="max-w-3xl space-y-2 border-b border-[#DDD3C2] pb-6">
        <p className="font-mono text-xs text-[#A3421E]">04 · QMS in everyday CNWL services</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D3E]">
          Worked CNWL case studies
        </h1>
        <p className="text-base text-[#43535A] leading-relaxed">
          Step through two practical examples showing how local teams connect Planning, Control, Improvement, and Assurance—then compare conditions before and after.
        </p>
      </div>

      {/* Case Selector Cards */}
      <div
        role="tablist"
        aria-label="Choose a CNWL case study"
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {CASE_STUDIES.map((cs) => {
          const isSelected = cs.id === activeCase.id;
          return (
            <button
              key={cs.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleCaseSwitch(cs.id)}
              className={`text-left p-5 sm:p-6 rounded-xl border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-white border-[#0F3D3E] shadow-xs'
                  : 'bg-[#FAF6EF] border-[#DDD3C2] hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#43535A] mb-2">
                <span>{cs.number}</span>
                <span>{cs.serviceSetting}</span>
              </div>
              <h2 className="font-serif text-xl font-semibold text-[#182328] leading-snug">
                {cs.title}
              </h2>
            </button>
          );
        })}
      </div>

      {/* Active Case Study Container */}
      <div className="bg-white border border-[#DDD3C2] rounded-xl overflow-hidden">
        {/* Case Context Strip */}
        <div className="p-6 sm:p-8 bg-[#F3ECE0]/60 border-b border-[#DDD3C2] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-[#0F3D3E]">
              {activeCase.number} · {activeCase.serviceSetting}
            </p>
            <button
              type="button"
              onClick={() => setShowCompare((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                showCompare
                  ? 'bg-[#0F3D3E] text-[#FAF6EF] border-[#0F3D3E]'
                  : 'bg-white text-[#0F3D3E] border-[#DDD3C2] hover:border-[#0F3D3E]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showCompare ? 'Back to step walkthrough' : 'Compare Before & After'}</span>
            </button>
          </div>
          <h2 className="font-serif text-2xl sm:text-[1.8rem] font-semibold text-[#182328]">
            {activeCase.title}
          </h2>
          <p className="text-sm sm:text-base text-[#43535A] leading-relaxed max-w-4xl">
            {activeCase.challengeSummary}
          </p>
        </div>

        {!showCompare ? (
          /* Interactive Step-by-Step Walkthrough */
          <div className="p-6 sm:p-8 space-y-8">
            {/* Step Switcher Rail */}
            <div
              role="tablist"
              aria-label="Case study QMS stages"
              className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
            >
              {activeCase.steps.map((step, index) => {
                const disc = QMS_ELEMENTS[step.discipline];
                const isActive = index === activeStepIndex;
                return (
                  <button
                    key={step.discipline}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepIndex(index)}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#FAF6EF] border-[#0F3D3E]'
                        : 'bg-white border-[#DDD3C2] hover:bg-[#FAF6EF]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className="font-mono text-xs font-semibold tabular-nums"
                        style={{ color: disc.textInkHex }}
                      >
                        Step 0{index + 1}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-6 rounded-full"
                        style={{
                          backgroundColor: isActive ? disc.accentHex : '#DDD3C2',
                        }}
                      />
                    </div>
                    <p className="text-sm font-semibold text-[#182328] whitespace-nowrap truncate">
                      {disc.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Step Content */}
            <div className="border border-[#DDD3C2] rounded-xl overflow-hidden">
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: currentDiscipline.accentHex }}
              />
              <div className="p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <p
                    className="font-mono text-xs font-semibold"
                    style={{ color: currentDiscipline.textInkHex }}
                  >
                    Stage 0{activeStepIndex + 1} of 04 · {currentDiscipline.title}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#182328]">
                    {currentStep.headline}
                  </h3>
                </div>

                <p className="text-base text-[#182328] leading-relaxed max-w-3xl">
                  {currentStep.narrative}
                </p>

                <div className="bg-[#FAF6EF] border border-[#DDD3C2] rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 shrink-0 mt-0.5"
                    style={{ color: currentDiscipline.textInkHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-xs text-[#43535A]">Key local deliverable</p>
                    <p className="text-sm font-semibold text-[#182328] mt-0.5">
                      {currentStep.keyAction}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-[#DDD3C2] text-[#182328] hover:bg-[#FAF6EF] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous stage</span>
              </button>

              {activeStepIndex < activeCase.steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveStepIndex((i) => i + 1)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C] cursor-pointer"
                >
                  <span>
                    Next: {QMS_ELEMENTS[activeCase.steps[activeStepIndex + 1].discipline].title}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCompare(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C] cursor-pointer"
                >
                  <span>View Before & After summary</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Compare Before & After View */
          <div className="p-6 sm:p-8 space-y-8">
            {/* Quantitative Impact Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeCase.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[#FAF6EF] border border-[#DDD3C2] rounded-lg p-5 space-y-3"
                >
                  <p className="font-mono text-xs text-[#43535A]">{metric.label}</p>
                  <div className="flex items-baseline gap-2.5 tabular-nums">
                    <span className="text-sm text-[#43535A] line-through">
                      {metric.before}
                    </span>
                    <span aria-hidden="true" className="text-[#43535A]">
                      →
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#0F3D3E]">
                      {metric.after}
                    </span>
                  </div>
                  {typeof metric.beforeRatio === 'number' &&
                    typeof metric.improvementRatio === 'number' && (
                      <div className="space-y-1.5 pt-1" aria-hidden="true">
                        <div className="h-2 w-full bg-[#E8DFD0] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#C85A32]/70 rounded-full"
                            style={{ width: `${metric.beforeRatio}%` }}
                          />
                        </div>
                        <div className="h-2 w-full bg-[#E8DFD0] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#3D6B52] rounded-full"
                            style={{ width: `${metric.improvementRatio}%` }}
                          />
                        </div>
                      </div>
                    )}
                  <p className="text-xs text-[#43535A] leading-relaxed">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Side-by-Side Before & After Conditions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-[#DDD3C2] rounded-xl p-6 space-y-4">
                <div className="border-b border-[#DDD3C2] pb-3">
                  <p className="font-mono text-xs text-[#A3421E] font-semibold">
                    Before QMS alignment
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#182328] mt-1">
                    Fragile routines & recurring delays
                  </h3>
                </div>
                <ul className="space-y-3 text-sm text-[#43535A] leading-relaxed">
                  {activeCase.beforeSummary.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="font-mono text-[#A3421E] mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#3D6B52]/40 bg-[#EDF3EF]/40 rounded-xl p-6 space-y-4">
                <div className="border-b border-[#3D6B52]/25 pb-3">
                  <p className="font-mono text-xs text-[#2F5741] font-semibold">
                    After embedding QMS
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#182328] mt-1">
                    Reliable control & sustained improvement
                  </h3>
                </div>
                <ul className="space-y-3 text-sm text-[#182328] leading-relaxed">
                  {activeCase.afterSummary.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#2F5741] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Key Takeaway */}
            <div className="bg-[#0F3D3E] text-[#FAF6EF] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1 max-w-2xl">
                <p className="font-mono text-xs text-[#E0B15C]">Why this worked</p>
                <p className="text-sm sm:text-base leading-relaxed">
                  {activeCase.keyTakeaway}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenTemplate('pdsa')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6EF] text-[#0F3D3E] text-sm font-semibold rounded-md hover:bg-[#F3ECE0] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>Draft your own PDSA</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
