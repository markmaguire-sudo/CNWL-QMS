import React, { useState } from 'react';
import {
  ArrowRight,
  RotateCcw,
  ShieldAlert,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import {
  DIAGNOSTIC_SITUATIONS,
  QMS_ELEMENTS,
  TRIAGE_QUESTIONS,
} from '../data/qmsData';
import { QmsDisciplineId, TriageStepOption, WorkspaceTemplateTab } from '../types/qms';

interface DiagnosticSectionProps {
  onOpenTemplate: (tab: WorkspaceTemplateTab) => void;
}

type DiagnosticMode = 'situations' | 'triage';

interface TriageResult {
  discipline: QmsDisciplineId;
  summary: string;
  response: string;
  avoid: string;
  pathTaken: string[];
}

export const DiagnosticSection: React.FC<DiagnosticSectionProps> = ({
  onOpenTemplate,
}) => {
  const [mode, setMode] = useState<DiagnosticMode>('situations');
  const [selectedSituationId, setSelectedSituationId] = useState<string>(
    DIAGNOSTIC_SITUATIONS[0].id
  );

  // Triage flow state
  const [currentStepId, setCurrentStepId] = useState<string>('q1');
  const [history, setHistory] = useState<{ question: string; choice: string }[]>([]);
  const [triageResult, setTriageResult] = useState<TriageResult | null>(null);

  const selectedSituation =
    DIAGNOSTIC_SITUATIONS.find((s) => s.id === selectedSituationId) ??
    DIAGNOSTIC_SITUATIONS[0];
  const situationDiscipline = QMS_ELEMENTS[selectedSituation.discipline];

  const handleTriageOption = (option: TriageStepOption) => {
    const currentQ = TRIAGE_QUESTIONS[currentStepId];
    const nextHistory = [
      ...history,
      { question: currentQ.question, choice: option.label },
    ];
    setHistory(nextHistory);

    if (option.resultDiscipline) {
      setTriageResult({
        discipline: option.resultDiscipline,
        summary: option.customSummary ?? QMS_ELEMENTS[option.resultDiscipline].corePurpose,
        response: option.customResponse ?? '',
        avoid: option.customAvoid ?? '',
        pathTaken: nextHistory.map((h) => h.choice),
      });
    } else if (option.nextStepId) {
      setCurrentStepId(option.nextStepId);
    }
  };

  const resetTriage = () => {
    setCurrentStepId('q1');
    setHistory([]);
    setTriageResult(null);
  };

  const currentQuestion = TRIAGE_QUESTIONS[currentStepId];

  return (
    <div className="space-y-10">
      {/* Section Header & Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DDD3C2] pb-6">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs text-[#A3421E]">Decision helper for team leads & staff</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D3E]">
            Which QMS response fits?
          </h1>
          <p className="text-base text-[#43535A] leading-relaxed">
            Not every operational headache needs a formal improvement project, and not every recurring gap can be fixed by a huddle reminder. Match a real CNWL situation or walk through three triage questions.
          </p>
        </div>

        {/* Interactive Mode Segmented Control */}
        <div
          role="tablist"
          aria-label="Diagnostic mode"
          className="inline-flex items-center p-1 bg-[#F3ECE0] border border-[#DDD3C2] rounded-lg self-start md:self-auto shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'situations'}
            onClick={() => setMode('situations')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'situations'
                ? 'bg-white text-[#0F3D3E] shadow-xs'
                : 'text-[#43535A] hover:text-[#182328]'
            }`}
          >
            Common situations
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'triage'}
            onClick={() => setMode('triage')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'triage'
                ? 'bg-white text-[#0F3D3E] shadow-xs'
                : 'text-[#43535A] hover:text-[#182328]'
            }`}
          >
            3-question triage
          </button>
        </div>
      </div>

      {mode === 'situations' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: 6 Operational Situations List */}
          <div className="lg:col-span-5 space-y-2.5" role="listbox" aria-label="Operational situations">
            {DIAGNOSTIC_SITUATIONS.map((item) => {
              const isSelected = item.id === selectedSituation.id;
              const disc = QMS_ELEMENTS[item.discipline];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSituationId(item.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#0F3D3E] shadow-xs'
                      : 'bg-[#FAF6EF] border-[#DDD3C2] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#43535A] mb-1.5">
                    <span className="truncate">{item.serviceContext}</span>
                    <span
                      className="shrink-0 font-semibold"
                      style={{ color: disc.textInkHex }}
                    >
                      {disc.shortLabel}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] font-semibold text-[#182328] leading-snug">
                    {item.situation}
                  </p>
                  <p className="text-xs text-[#43535A] mt-1.5 leading-relaxed">
                    {item.symptomSummary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Structured Recommendation Panel */}
          <div className="lg:col-span-7 bg-white border border-[#DDD3C2] rounded-xl overflow-hidden lg:sticky lg:top-24">
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: situationDiscipline.accentHex }}
            />
            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#43535A]">
                  <span>Recommended discipline</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className="font-semibold"
                    style={{ color: situationDiscipline.textInkHex }}
                  >
                    Element {situationDiscipline.number}: {situationDiscipline.title}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#182328] leading-snug">
                  {selectedSituation.situation}
                </h2>
              </div>

              {/* Why it fits */}
              <div className="space-y-1.5 border-t border-[#DDD3C2] pt-5">
                <h3 className="font-mono text-xs font-semibold text-[#43535A]">
                  Why {situationDiscipline.title} fits
                </h3>
                <p className="text-sm sm:text-[15px] text-[#182328] leading-relaxed">
                  {selectedSituation.whyItFits}
                </p>
              </div>

              {/* Practical local response */}
              <div className="bg-[#FAF6EF] border border-[#DDD3C2] rounded-lg p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#0F3D3E]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-semibold">
                    Practical local response
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-[#182328] leading-relaxed">
                  {selectedSituation.practicalResponse}
                </p>
              </div>

              {/* What to avoid */}
              <div className="bg-[#F9EFEA]/70 border border-[#E5C9BC] rounded-lg p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#A3421E]">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-semibold">
                    What to avoid doing
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-[#182328] leading-relaxed">
                  {selectedSituation.whatToAvoid}
                </p>
              </div>

              {/* Direct Workspace Link */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#DDD3C2]">
                <div className="text-xs text-[#43535A]">
                  Next step in your team workspace:{' '}
                  <strong className="text-[#182328]">
                    {selectedSituation.targetTemplateLabel}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTemplate(selectedSituation.targetTemplate)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F3D3E] text-[#FAF6EF] text-sm font-medium rounded-md hover:bg-[#0A2B2C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Open matching template</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* 3-Question Interactive Triage Flow */
        <div className="max-w-3xl mx-auto">
          {!triageResult ? (
            <div className="bg-white border border-[#DDD3C2] rounded-xl p-6 sm:p-9 space-y-7">
              <div className="flex items-center justify-between gap-4 border-b border-[#DDD3C2] pb-4">
                <p className="font-mono text-xs text-[#A3421E] tabular-nums">
                  Question {currentQuestion.stepNumber} of 3
                </p>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={resetTriage}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#43535A] hover:text-[#182328] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Start again</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#182328] leading-snug">
                  {currentQuestion.question}
                </h2>
                <p className="text-sm sm:text-base text-[#43535A]">
                  {currentQuestion.helperText}
                </p>
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleTriageOption(opt)}
                    className="w-full text-left p-5 rounded-lg border border-[#DDD3C2] bg-[#FAF6EF] hover:bg-white hover:border-[#0F3D3E] transition-colors flex items-start justify-between gap-4 cursor-pointer group"
                  >
                    <div className="space-y-1">
                      <p className="text-base font-semibold text-[#182328] group-hover:text-[#0F3D3E]">
                        {opt.label}
                      </p>
                      <p className="text-sm text-[#43535A] leading-relaxed">
                        {opt.detail}
                      </p>
                    </div>
                    <ChevronRight
                      className="w-5 h-5 text-[#43535A] group-hover:text-[#0F3D3E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            (() => {
              const disc = QMS_ELEMENTS[triageResult.discipline];
              return (
                <div className="bg-white border border-[#DDD3C2] rounded-xl overflow-hidden">
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: disc.accentHex }}
                  />
                  <div className="p-6 sm:p-9 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD3C2] pb-4">
                      <p
                        className="font-mono text-xs font-semibold"
                        style={{ color: disc.textInkHex }}
                      >
                        Triage result · Element {disc.number}: {disc.title}
                      </p>
                      <button
                        type="button"
                        onClick={resetTriage}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#43535A] hover:text-[#182328] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Run triage again</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#182328]">
                        Start with {disc.title}
                      </h2>
                      <p className="text-base text-[#43535A] leading-relaxed">
                        {triageResult.summary}
                      </p>
                    </div>

                    {/* Path taken */}
                    <div className="text-xs text-[#43535A] space-y-1">
                      <p className="font-mono">Your answers:</p>
                      <ul className="space-y-1">
                        {triageResult.pathTaken.map((ans, idx) => (
                          <li key={idx}>
                            <span className="font-mono text-[#0F3D3E] mr-1.5">
                              0{idx + 1}.
                            </span>
                            {ans}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#FAF6EF] border border-[#DDD3C2] rounded-lg p-5 space-y-2">
                        <div className="flex items-center gap-2 text-[#0F3D3E]">
                          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <h3 className="font-mono text-xs font-semibold">
                            Recommended local step
                          </h3>
                        </div>
                        <p className="text-sm text-[#182328] leading-relaxed">
                          {triageResult.response}
                        </p>
                      </div>

                      <div className="bg-[#F9EFEA]/70 border border-[#E5C9BC] rounded-lg p-5 space-y-2">
                        <div className="flex items-center gap-2 text-[#A3421E]">
                          <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <h3 className="font-mono text-xs font-semibold">
                            What to avoid
                          </h3>
                        </div>
                        <p className="text-sm text-[#182328] leading-relaxed">
                          {triageResult.avoid}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#DDD3C2] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#43535A]">
                        Suggested template: <strong className="text-[#182328]">{disc.templateLabel}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenTemplate(disc.recommendedTemplate)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F3D3E] text-[#FAF6EF] text-sm font-medium rounded-md hover:bg-[#0A2B2C] transition-colors cursor-pointer"
                      >
                        <span>Open {disc.templateLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()
          )}
        </div>
      )}
    </div>
  );
};
