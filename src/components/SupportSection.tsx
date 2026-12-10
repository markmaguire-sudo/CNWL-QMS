import React from 'react';
import { ArrowRight, BookOpen, Download } from 'lucide-react';
import { CNWL_SUPPORT_DIRECTORY, GETTING_STARTED_STEPS } from '../data/qmsData';
import { WorkspaceTemplateTab } from '../types/qms';

interface SupportSectionProps {
  onOpenTemplate: (tab: WorkspaceTemplateTab) => void;
}

export const SupportSection: React.FC<SupportSectionProps> = ({
  onOpenTemplate,
}) => {
  return (
    <div className="space-y-14">
      {/* Header */}
      <div className="max-w-3xl space-y-2 border-b border-[#DDD3C2] pb-6">
        <p className="font-mono text-xs text-[#A3421E]">
          07 · Starting small & building momentum
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D3E]">
          Getting started in your team
        </h1>
        <p className="text-base text-[#43535A] leading-relaxed">
          Building a local QMS does not require waiting for a new IT system or a Trust-wide launch. The most effective way to begin is with one core process that currently causes frustration for staff or delays for patients.
        </p>
      </div>

      {/* Four Practical First Steps */}
      <section aria-label="Four practical first steps" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GETTING_STARTED_STEPS.map((step) => (
          <article
            key={step.number}
            className="bg-white border border-[#DDD3C2] rounded-xl p-6 sm:p-7 space-y-3"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#C85A32] text-[#FAF6EF] font-mono text-xs font-semibold tabular-nums shrink-0">
                {step.number}
              </span>
              <h2 className="font-serif text-xl font-semibold text-[#182328]">
                {step.title}
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#43535A] leading-relaxed pl-11">
              {step.description}
            </p>
          </article>
        ))}
      </section>

      {/* CNWL Local Support Directory */}
      <section aria-labelledby="support-directory-heading" className="space-y-6">
        <div className="bg-[#0F3D3E] text-[#FAF6EF] rounded-xl p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs text-[#E0B15C]">
              CNWL local support directory
            </p>
            <h2
              id="support-directory-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF6EF]"
            >
              Where to get support in CNWL
            </h2>
            <p className="text-sm sm:text-base text-[#E2ECEB] leading-relaxed">
              Used well, a Quality Management System gives local teams greater control over their daily work and greater confidence in the care they provide. You do not have to build it alone—reach out to your divisional support teams to co-design your local quality plan or coach a first PDSA cycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CNWL_SUPPORT_DIRECTORY.map((contact) => (
              <div
                key={contact.id}
                className="bg-[#0A2B2C]/75 border border-white/15 rounded-lg p-5 space-y-3"
              >
                <div className="space-y-1">
                  <p className="font-mono text-[11px] text-[#E0B15C]">
                    {contact.focus}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#FAF6EF]">
                    {contact.teamName}
                  </h3>
                </div>
                <p className="text-sm text-[#E2ECEB] leading-relaxed">
                  {contact.whenToContact}
                </p>
                <p className="text-xs italic text-[#C8D8D8] border-t border-white/12 pt-3 leading-relaxed">
                  Suggested starter: {contact.firstQuestionToAsk}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Companion Staff Field Guide PDF & Direct Workspace CTA */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#DDD3C2] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#0F3D3E]">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold">
                Printable companion handbook
              </p>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#182328]">
              CNWL QMS Staff Field Guide (Edition 1.0)
            </h3>
            <p className="text-sm text-[#43535A] leading-relaxed">
              Need an offline copy for team away-days, clinical supervision, or ward noticeboards? Download the 8-page illustrated CNWL Staff Field Guide PDF containing the core framework, worked examples, and printable templates.
            </p>
          </div>
          <div>
            <a
              href="/assets/aistudio/CNWL_QMS_Staff_Booklet_80769de3.pdf"
              download="CNWL_QMS_Staff_Booklet.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#0F3D3E] text-[#0F3D3E] hover:bg-[#FAF6EF] transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download Staff Field Guide (PDF)</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F3ECE0] border border-[#DDD3C2] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <p className="font-mono text-xs text-[#A3421E]">Ready to begin?</p>
            <h3 className="font-serif text-xl font-semibold text-[#182328]">
              Draft your first one-page plan
            </h3>
            <p className="text-sm text-[#43535A] leading-relaxed">
              Open the Local Team QMS Workspace to capture your service standards, daily huddle escalation matrix, or first two-week PDSA test.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onOpenTemplate('plan')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C] transition-colors cursor-pointer"
            >
              <span>Open Team Workspace</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
