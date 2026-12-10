import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PRACTICE_SCENARIOS } from '../data/qmsData';
import { WorkspaceTemplateTab } from '../types/qms';

interface ScenariosSectionProps {
  onOpenTemplate: (tab: WorkspaceTemplateTab) => void;
}

export const ScenariosSection: React.FC<ScenariosSectionProps> = ({
  onOpenTemplate,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const activeScenario = PRACTICE_SCENARIOS[currentIndex];
  const selectedOptionId = answers[activeScenario.id];
  const selectedOption = activeScenario.options.find(
    (o) => o.id === selectedOptionId
  );

  const answeredCount = Object.keys(answers).length;
  const correctCount = PRACTICE_SCENARIOS.filter((sc) => {
    const chosen = answers[sc.id];
    return sc.options.some((o) => o.id === chosen && o.isCorrect);
  }).length;
  const allCompleted = answeredCount === PRACTICE_SCENARIOS.length;

  const handleSelectOption = (scenarioId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [scenarioId]: optionId }));
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
  };

  return (
    <div className="space-y-10">
      {/* Header + Plain Progress Indicator */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DDD3C2] pb-6">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs text-[#A3421E]">06 · Applied Practice</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D3E]">
            Applied practice scenarios
          </h1>
          <p className="text-base text-[#43535A] leading-relaxed">
            Work through five everyday NHS operational situations to practise choosing the right QMS discipline, spotting missing measures, and distinguishing genuine assurance from box-ticking.
          </p>
        </div>

        <div className="bg-white border border-[#DDD3C2] rounded-lg px-4 py-3 flex items-center gap-4 shrink-0">
          <div className="space-y-0.5">
            <p className="font-mono text-[11px] text-[#43535A]">Progress</p>
            <p className="text-sm font-semibold text-[#182328] tabular-nums">
              {answeredCount} of {PRACTICE_SCENARIOS.length} reviewed
            </p>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#43535A] hover:text-[#182328] border-l border-[#DDD3C2] pl-4 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Scenario Index Strip */}
      <div
        role="tablist"
        aria-label="Practice scenarios"
        className="grid grid-cols-5 gap-2 sm:gap-3"
      >
        {PRACTICE_SCENARIOS.map((sc, idx) => {
          const isCurrent = idx === currentIndex;
          const chosenId = answers[sc.id];
          const chosenOpt = sc.options.find((o) => o.id === chosenId);
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setCurrentIndex(idx)}
              className={`px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-white border-[#0F3D3E] shadow-xs'
                  : 'bg-[#FAF6EF] border-[#DDD3C2] hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-xs font-semibold text-[#0F3D3E] tabular-nums">
                  0{idx + 1}
                </span>
                {chosenOpt &&
                  (chosenOpt.isCorrect ? (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#2F5741] shrink-0"
                      aria-label="Completed accurately"
                    />
                  ) : (
                    <XCircle
                      className="w-3.5 h-3.5 text-[#A3421E] shrink-0"
                      aria-label="Reviewed with coaching note"
                    />
                  ))}
              </div>
              <p className="hidden sm:block text-xs text-[#43535A] truncate mt-1">
                {sc.setting}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Scenario Card */}
      <div className="bg-white border border-[#DDD3C2] rounded-xl p-6 sm:p-8 lg:p-10 space-y-7">
        <div className="space-y-2 border-b border-[#DDD3C2] pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#43535A]">
            <span className="text-[#0F3D3E] font-semibold">
              {activeScenario.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeScenario.setting}</span>
            <span aria-hidden="true">·</span>
            <span>{activeScenario.topic}</span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#182328] leading-snug">
            {activeScenario.prompt}
          </h2>
        </div>

        {/* Options */}
        <div role="radiogroup" aria-label="Choose the best QMS action" className="space-y-3">
          {activeScenario.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const showOutcome = Boolean(selectedOptionId);

            let cardClasses =
              'bg-[#FAF6EF] border-[#DDD3C2] hover:bg-white hover:border-[#0F3D3E]';
            if (showOutcome && isSelected && opt.isCorrect) {
              cardClasses = 'bg-[#EDF3EF] border-[#3D6B52]';
            } else if (showOutcome && isSelected && !opt.isCorrect) {
              cardClasses = 'bg-[#F9EFEA] border-[#C85A32]';
            } else if (showOutcome && opt.isCorrect) {
              cardClasses = 'bg-[#EDF3EF]/40 border-[#3D6B52]/50';
            }

            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectOption(activeScenario.id, opt.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-lg border transition-colors flex items-start gap-3.5 cursor-pointer ${cardClasses}`}
              >
                <span className="font-mono text-xs font-semibold uppercase text-[#0F3D3E] mt-0.5 shrink-0">
                  {opt.id}.
                </span>
                <span className="text-sm sm:text-[15px] text-[#182328] leading-relaxed font-medium flex-1">
                  {opt.label}
                </span>
                {showOutcome && opt.isCorrect && (
                  <CheckCircle2
                    className="w-5 h-5 text-[#2F5741] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                {showOutcome && isSelected && !opt.isCorrect && (
                  <XCircle
                    className="w-5 h-5 text-[#A3421E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Grounded Coaching Feedback */}
        {selectedOption && (
          <div
            role="status"
            className={`rounded-xl border p-5 sm:p-6 space-y-3 ${
              selectedOption.isCorrect
                ? 'bg-[#EDF3EF]/70 border-[#3D6B52]/40'
                : 'bg-[#FAF6EF] border-[#DDD3C2]'
            }`}
          >
            <p
              className={`font-mono text-xs font-semibold ${
                selectedOption.isCorrect ? 'text-[#2F5741]' : 'text-[#A3421E]'
              }`}
            >
              {selectedOption.isCorrect
                ? 'Strong local QMS judgement'
                : 'Coaching note — worth reconsidering'}
            </p>
            <p className="text-sm sm:text-[15px] text-[#182328] leading-relaxed">
              {selectedOption.feedback}
            </p>
            {!selectedOption.isCorrect && (
              <p className="text-sm text-[#43535A] leading-relaxed border-t border-[#DDD3C2] pt-3">
                <strong className="text-[#182328]">Stronger option: </strong>
                {activeScenario.options.find((o) => o.isCorrect)?.label}
              </p>
            )}
            <p className="text-xs font-medium text-[#0F3D3E] border-t border-[#DDD3C2] pt-3">
              Key principle: {activeScenario.takeaway}
            </p>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#DDD3C2]">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-[#DDD3C2] text-[#182328] hover:bg-[#FAF6EF] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous scenario</span>
          </button>

          {currentIndex < PRACTICE_SCENARIOS.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => i + 1)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C] cursor-pointer"
            >
              <span>Next scenario</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenTemplate('plan')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C] cursor-pointer"
            >
              <span>Apply in Team Workspace</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Measured Summary when all 5 scenarios are reviewed */}
      {allCompleted && (
        <div className="bg-[#0F3D3E] text-[#FAF6EF] rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-xs text-[#E0B15C] tabular-nums">
              Review complete · {correctCount} of {PRACTICE_SCENARIOS.length} matched on first/current selection
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold">
              Ready to apply these habits to your own pathway
            </h3>
            <p className="text-sm text-[#E2ECEB] leading-relaxed">
              The quickest way to embed QMS locally is to pick one high-friction process with your team and capture a simple Quality Plan or Daily Control Matrix.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 text-sm font-medium rounded-md border border-white/30 text-[#FAF6EF] hover:bg-white/10 cursor-pointer"
            >
              Review again
            </button>
            <button
              type="button"
              onClick={() => onOpenTemplate('control')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md bg-[#FAF6EF] text-[#0F3D3E] hover:bg-[#F3ECE0] cursor-pointer"
            >
              <span>Open Team Workspace</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
