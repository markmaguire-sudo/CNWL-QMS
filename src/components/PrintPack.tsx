import React from 'react';
import { READ_ONLY_CONTROL_EXAMPLE } from '../data/qmsData';
import { WorkspaceState, WorkspaceTemplateTab } from '../types/qms';

interface PrintPackProps {
  workspace: WorkspaceState;
  printScope: 'all' | WorkspaceTemplateTab;
}

export const PrintPack: React.FC<PrintPackProps> = ({ workspace, printScope }) => {
  const showPlan = printScope === 'all' || printScope === 'plan';
  const showControl = printScope === 'all' || printScope === 'control';
  const showPdsa = printScope === 'all' || printScope === 'pdsa';

  const displayText = (val: string) =>
    val.trim() ? val : '— Not entered —';

  return (
    <div className="print-only hidden bg-white text-[#182328] font-sans">
      {/* Shared CNWL A4 Header */}
      <div className="border-b-2 border-[#0F3D3E] pb-4 mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] tracking-wider uppercase text-[#43535A]">
            Central and North West London NHS Foundation Trust · Achieving Clinical Excellence (ACE)
          </p>
          <h1 className="font-serif text-2xl font-semibold text-[#0F3D3E] mt-1">
            Local Quality Management System (QMS) Working Record
          </h1>
        </div>
        <div className="bg-[#005EB8] text-white font-bold italic text-xs px-2.5 py-1 rounded-[2px] shrink-0">
          NHS
        </div>
      </div>

      {/* Team Metadata Bar */}
      <div className="grid grid-cols-3 gap-4 border border-[#DDD3C2] bg-[#FAF6EF] p-3.5 rounded-md mb-5 text-xs">
        <div>
          <p className="font-mono text-[10px] text-[#43535A] uppercase">Service / Team Name</p>
          <p className="font-semibold text-[#182328] mt-0.5">
            {displayText(workspace.teamHeader.serviceName)}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-[#43535A] uppercase">Clinical / Operational Lead</p>
          <p className="font-semibold text-[#182328] mt-0.5">
            {displayText(workspace.teamHeader.leadName)}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-[#43535A] uppercase">Review Date</p>
          <p className="font-semibold text-[#182328] mt-0.5 tabular-nums">
            {displayText(workspace.teamHeader.reviewDate)}
          </p>
        </div>
      </div>

      {/* IG Notice */}
      <p className="text-[10px] text-[#43535A] border border-[#DDD3C2] px-3 py-2 rounded mb-6">
        <strong>Information Governance notice:</strong> This document is for service-level quality planning and operational control only. Do not include patient-identifiable data (PID) or confidential clinical details.
      </p>

      {/* Template 1: Local Service Quality Plan */}
      {showPlan && (
        <section className="mb-8">
          <div className="flex items-baseline justify-between border-b border-[#0F3D3E] pb-1.5 mb-3">
            <h2 className="font-serif text-lg font-semibold text-[#0F3D3E]">
              Template 1: Local Service Quality Plan
            </h2>
            <span className="font-mono text-[10px] text-[#0F3D3E] uppercase">
              Quality Planning
            </span>
          </div>

          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#0F3D3E] text-white text-left">
                <th className="p-2.5 font-mono text-[10px] uppercase w-1/3 border border-[#0F3D3E]">
                  Section
                </th>
                <th className="p-2.5 font-mono text-[10px] uppercase border border-[#0F3D3E]">
                  Local Team Entry
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Service purpose & scope
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.qualityPlan.purposeAndScope)}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Service user & carer input
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.qualityPlan.serviceUserInput)}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Core standards
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.qualityPlan.coreStandards)}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Key measures (3 to 5 max)
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top">
                  {workspace.qualityPlan.keyMeasures.some((m) => m.trim()) ? (
                    <ol className="list-decimal pl-4 space-y-1">
                      {workspace.qualityPlan.keyMeasures
                        .filter((m) => m.trim())
                        .map((m, idx) => (
                          <li key={idx}>{m}</li>
                        ))}
                    </ol>
                  ) : (
                    <span>— Not entered —</span>
                  )}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Known bottlenecks & risks
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.qualityPlan.bottlenecksAndRisks)}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Review rhythm
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.qualityPlan.reviewRhythm)}
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {/* Template 2: Daily Quality Control & Escalation Matrix */}
      {showControl && (
        <section className={showPlan ? 'print-break-before mb-8' : 'mb-8'}>
          <div className="flex items-baseline justify-between border-b border-[#C85A32] pb-1.5 mb-3">
            <h2 className="font-serif text-lg font-semibold text-[#0F3D3E]">
              Template 2: Daily Quality Control & Escalation Matrix
            </h2>
            <span className="font-mono text-[10px] text-[#A3421E] uppercase">
              Quality Control
            </span>
          </div>

          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#0F3D3E] text-white text-left">
                <th className="p-2 font-mono text-[10px] uppercase border border-[#0F3D3E]">
                  Core process
                </th>
                <th className="p-2 font-mono text-[10px] uppercase border border-[#0F3D3E]">
                  Check & frequency
                </th>
                <th className="p-2 font-mono text-[10px] uppercase border border-[#0F3D3E]">
                  In-control standard
                </th>
                <th className="p-2 font-mono text-[10px] uppercase border border-[#0F3D3E]">
                  Immediate local action
                </th>
                <th className="p-2 font-mono text-[10px] uppercase border border-[#0F3D3E]">
                  Escalation trigger & owner
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-[#FAF6EF] text-[#43535A] italic print-avoid-break">
                <td className="p-2 border border-[#DDD3C2] align-top">
                  {READ_ONLY_CONTROL_EXAMPLE.coreProcess}
                </td>
                <td className="p-2 border border-[#DDD3C2] align-top">
                  {READ_ONLY_CONTROL_EXAMPLE.checkFrequency}
                </td>
                <td className="p-2 border border-[#DDD3C2] align-top">
                  {READ_ONLY_CONTROL_EXAMPLE.inControlStandard}
                </td>
                <td className="p-2 border border-[#DDD3C2] align-top">
                  {READ_ONLY_CONTROL_EXAMPLE.immediateLocalAction}
                </td>
                <td className="p-2 border border-[#DDD3C2] align-top">
                  {READ_ONLY_CONTROL_EXAMPLE.escalationTriggerOwner}
                </td>
              </tr>
              {workspace.controlMatrix.map((row) => (
                <tr key={row.id} className="print-avoid-break">
                  <td className="p-2 border border-[#DDD3C2] align-top font-medium">
                    {displayText(row.coreProcess)}
                  </td>
                  <td className="p-2 border border-[#DDD3C2] align-top">
                    {displayText(row.checkFrequency)}
                  </td>
                  <td className="p-2 border border-[#DDD3C2] align-top">
                    {displayText(row.inControlStandard)}
                  </td>
                  <td className="p-2 border border-[#DDD3C2] align-top">
                    {displayText(row.immediateLocalAction)}
                  </td>
                  <td className="p-2 border border-[#DDD3C2] align-top">
                    {displayText(row.escalationTriggerOwner)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Template 3: Local PDSA Testing Record */}
      {showPdsa && (
        <section className={showPlan || showControl ? 'print-break-before' : ''}>
          <div className="flex items-baseline justify-between border-b border-[#3D6B52] pb-1.5 mb-3">
            <h2 className="font-serif text-lg font-semibold text-[#0F3D3E]">
              Template 3: Local PDSA Testing Record
            </h2>
            <span className="font-mono text-[10px] text-[#2F5741] uppercase">
              Quality Improvement
            </span>
          </div>

          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#0F3D3E] text-white text-left">
                <th className="p-2.5 font-mono text-[10px] uppercase w-1/4 border border-[#0F3D3E]">
                  PDSA Stage
                </th>
                <th className="p-2.5 font-mono text-[10px] uppercase border border-[#0F3D3E]">
                  Team Working Record
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Aim
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.pdsaRecord.aim)}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Plan
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.pdsaRecord.plan)}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Measure
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top space-y-2">
                  <div>
                    <strong>Outcome measure:</strong>{' '}
                    {displayText(workspace.pdsaRecord.measureOutcome)}
                  </div>
                  <div>
                    <strong>Process measure:</strong>{' '}
                    {displayText(workspace.pdsaRecord.measureProcess)}
                  </div>
                  <div>
                    <strong>Balancing measure:</strong>{' '}
                    {displayText(workspace.pdsaRecord.measureBalancing)}
                  </div>
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Do
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.pdsaRecord.doNotes)}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Study
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top whitespace-pre-wrap">
                  {displayText(workspace.pdsaRecord.studyNotes)}
                </td>
              </tr>
              <tr className="print-avoid-break">
                <td className="p-2.5 border border-[#DDD3C2] align-top font-semibold bg-[#FAF6EF]/60">
                  Act
                </td>
                <td className="p-2.5 border border-[#DDD3C2] align-top space-y-1.5 whitespace-pre-wrap">
                  {workspace.pdsaRecord.actDecision && (
                    <div className="font-mono text-[10px] uppercase font-semibold text-[#0F3D3E]">
                      Decision: {workspace.pdsaRecord.actDecision}
                    </div>
                  )}
                  <div>{displayText(workspace.pdsaRecord.actNotes)}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
};
