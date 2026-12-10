import React, { useRef, useState } from 'react';
import {
  Check,
  Download,
  FileText,
  Plus,
  Printer,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  EMPTY_WORKSPACE_STATE,
  EXAMPLE_WORKSPACE_STATE,
  READ_ONLY_CONTROL_EXAMPLE,
} from '../data/qmsData';
import {
  ControlMatrixRow,
  WorkspaceState,
  WorkspaceTemplateTab,
} from '../types/qms';

interface WorkspaceSectionProps {
  workspace: WorkspaceState;
  activeTab: WorkspaceTemplateTab;
  lastSavedLabel: string;
  onTabChange: (tab: WorkspaceTemplateTab) => void;
  onChange: (next: WorkspaceState) => void;
  onTriggerPrint: (scope: 'all' | WorkspaceTemplateTab) => void;
}

const TAB_CONFIG: {
  id: WorkspaceTemplateTab;
  number: string;
  title: string;
  disciplineLabel: string;
  accentHex: string;
  textInkHex: string;
}[] = [
  {
    id: 'plan',
    number: 'Template 1',
    title: 'Local Service Quality Plan',
    disciplineLabel: 'Quality Planning',
    accentHex: '#0F3D3E',
    textInkHex: '#0F3D3E',
  },
  {
    id: 'control',
    number: 'Template 2',
    title: 'Daily Control & Escalation Matrix',
    disciplineLabel: 'Quality Control',
    accentHex: '#C85A32',
    textInkHex: '#A3421E',
  },
  {
    id: 'pdsa',
    number: 'Template 3',
    title: 'Local PDSA Testing Record',
    disciplineLabel: 'Quality Improvement',
    accentHex: '#3D6B52',
    textInkHex: '#2F5741',
  },
];

export const WorkspaceSection: React.FC<WorkspaceSectionProps> = ({
  workspace,
  activeTab,
  lastSavedLabel,
  onTabChange,
  onChange,
  onTriggerPrint,
}) => {
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [printMenuOpen, setPrintMenuOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'info' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const showTransientMessage = (type: 'info' | 'error', text: string) => {
    setStatusMessage({ type, text });
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  };

  const updateTeamHeader = (
    field: keyof WorkspaceState['teamHeader'],
    value: string
  ) => {
    onChange({
      ...workspace,
      updatedAt: new Date().toISOString(),
      teamHeader: {
        ...workspace.teamHeader,
        [field]: value,
      },
    });
  };

  const updateQualityPlan = (
    field: keyof WorkspaceState['qualityPlan'],
    value: string | string[]
  ) => {
    onChange({
      ...workspace,
      updatedAt: new Date().toISOString(),
      qualityPlan: {
        ...workspace.qualityPlan,
        [field]: value,
      },
    });
  };

  const updateMeasureItem = (index: number, value: string) => {
    const nextMeasures = [...workspace.qualityPlan.keyMeasures];
    nextMeasures[index] = value;
    updateQualityPlan('keyMeasures', nextMeasures);
  };

  const addMeasureItem = () => {
    if (workspace.qualityPlan.keyMeasures.length >= 5) return;
    updateQualityPlan('keyMeasures', [...workspace.qualityPlan.keyMeasures, '']);
  };

  const removeMeasureItem = (index: number) => {
    if (workspace.qualityPlan.keyMeasures.length <= 3) return;
    updateQualityPlan(
      'keyMeasures',
      workspace.qualityPlan.keyMeasures.filter((_, i) => i !== index)
    );
  };

  const updateControlRow = (
    id: string,
    field: keyof ControlMatrixRow,
    value: string
  ) => {
    onChange({
      ...workspace,
      updatedAt: new Date().toISOString(),
      controlMatrix: workspace.controlMatrix.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
    });
  };

  const addControlRow = () => {
    const newRow: ControlMatrixRow = {
      id: `row-${Date.now()}`,
      coreProcess: '',
      checkFrequency: '',
      inControlStandard: '',
      immediateLocalAction: '',
      escalationTriggerOwner: '',
    };
    onChange({
      ...workspace,
      updatedAt: new Date().toISOString(),
      controlMatrix: [...workspace.controlMatrix, newRow],
    });
  };

  const deleteControlRow = (id: string) => {
    if (workspace.controlMatrix.length <= 1) {
      onChange({
        ...workspace,
        updatedAt: new Date().toISOString(),
        controlMatrix: [
          {
            id: `row-${Date.now()}`,
            coreProcess: '',
            checkFrequency: '',
            inControlStandard: '',
            immediateLocalAction: '',
            escalationTriggerOwner: '',
          },
        ],
      });
      return;
    }
    onChange({
      ...workspace,
      updatedAt: new Date().toISOString(),
      controlMatrix: workspace.controlMatrix.filter((r) => r.id !== id),
    });
  };

  const updatePdsaField = <K extends keyof WorkspaceState['pdsaRecord']>(
    field: K,
    value: WorkspaceState['pdsaRecord'][K]
  ) => {
    onChange({
      ...workspace,
      updatedAt: new Date().toISOString(),
      pdsaRecord: {
        ...workspace.pdsaRecord,
        [field]: value,
      },
    });
  };

  const handleLoadExample = () => {
    onChange({
      ...EXAMPLE_WORKSPACE_STATE,
      updatedAt: new Date().toISOString(),
    });
    setConfirmClearOpen(false);
    showTransientMessage(
      'info',
      'Example CNWL data loaded across all three templates.'
    );
  };

  const handleConfirmClear = () => {
    onChange({
      ...EMPTY_WORKSPACE_STATE,
      updatedAt: new Date().toISOString(),
    });
    setConfirmClearOpen(false);
    showTransientMessage('info', 'All template entries have been cleared.');
  };

  const handleExportJson = () => {
    const safeName = (workspace.teamHeader.serviceName || 'cnwl-team-qms')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const dateStamp = new Date().toISOString().slice(0, 10);
    const filename = `${safeName || 'cnwl-team-qms'}-${dateStamp}.json`;

    const blob = new Blob([JSON.stringify(workspace, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showTransientMessage(
      'info',
      `Saved ${filename}. You can store this file in SharePoint or Teams and re-import it later.`
    );
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (
          !parsed ||
          typeof parsed !== 'object' ||
          !parsed.teamHeader ||
          !parsed.qualityPlan ||
          !Array.isArray(parsed.controlMatrix) ||
          !parsed.pdsaRecord
        ) {
          throw new Error('Unrecognised QMS file format');
        }
        const measures = Array.isArray(parsed.qualityPlan.keyMeasures)
          ? parsed.qualityPlan.keyMeasures.slice(0, 5).map(String)
          : ['', '', ''];
        while (measures.length < 3) measures.push('');

        onChange({
          version: 1,
          updatedAt: new Date().toISOString(),
          teamHeader: {
            serviceName: String(parsed.teamHeader.serviceName ?? ''),
            leadName: String(parsed.teamHeader.leadName ?? ''),
            reviewDate: String(parsed.teamHeader.reviewDate ?? ''),
          },
          qualityPlan: {
            purposeAndScope: String(parsed.qualityPlan.purposeAndScope ?? ''),
            serviceUserInput: String(parsed.qualityPlan.serviceUserInput ?? ''),
            coreStandards: String(parsed.qualityPlan.coreStandards ?? ''),
            keyMeasures: measures,
            bottlenecksAndRisks: String(parsed.qualityPlan.bottlenecksAndRisks ?? ''),
            reviewRhythm: String(parsed.qualityPlan.reviewRhythm ?? ''),
          },
          controlMatrix:
            parsed.controlMatrix.length > 0
              ? parsed.controlMatrix.map((row: Record<string, unknown>, idx: number) => ({
                  id: String(row.id ?? `imported-${idx}-${Date.now()}`),
                  coreProcess: String(row.coreProcess ?? ''),
                  checkFrequency: String(row.checkFrequency ?? ''),
                  inControlStandard: String(row.inControlStandard ?? ''),
                  immediateLocalAction: String(row.immediateLocalAction ?? ''),
                  escalationTriggerOwner: String(row.escalationTriggerOwner ?? ''),
                }))
              : EMPTY_WORKSPACE_STATE.controlMatrix,
          pdsaRecord: {
            aim: String(parsed.pdsaRecord.aim ?? ''),
            plan: String(parsed.pdsaRecord.plan ?? ''),
            measureOutcome: String(parsed.pdsaRecord.measureOutcome ?? ''),
            measureProcess: String(parsed.pdsaRecord.measureProcess ?? ''),
            measureBalancing: String(parsed.pdsaRecord.measureBalancing ?? ''),
            doNotes: String(parsed.pdsaRecord.doNotes ?? ''),
            studyNotes: String(parsed.pdsaRecord.studyNotes ?? ''),
            actDecision:
              parsed.pdsaRecord.actDecision === 'adopt' ||
              parsed.pdsaRecord.actDecision === 'adapt' ||
              parsed.pdsaRecord.actDecision === 'abandon'
                ? parsed.pdsaRecord.actDecision
                : '',
            actNotes: String(parsed.pdsaRecord.actNotes ?? ''),
          },
        });
        showTransientMessage('info', `Imported "${file.name}" into your workspace.`);
      } catch {
        showTransientMessage(
          'error',
          'Could not read that file. Please choose a JSON file previously exported from this QMS Hub.'
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const activeTabMeta = TAB_CONFIG.find((t) => t.id === activeTab) ?? TAB_CONFIG[0];

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#DDD3C2] pb-6">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs text-[#A3421E]">05 · Local Toolkit</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D3E]">
            Local Team QMS Workspace
          </h1>
          <p className="text-base text-[#43535A] leading-relaxed">
            Draft your team’s Quality Plan, Daily Control Matrix, and PDSA Testing Record. Export as JSON to store in SharePoint or Teams, or print cleanly onto A4 pages.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#2F5741] shrink-0">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{lastSavedLabel}</span>
        </div>
      </div>

      {/* Prominent Information Governance Notice */}
      <div
        role="note"
        aria-label="Information Governance notice"
        className="bg-[#F9EFEA] border border-[#DFB9A8] rounded-xl p-4 sm:p-5 flex items-start gap-3.5"
      >
        <ShieldAlert
          className="w-5 h-5 text-[#A3421E] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-0.5">
          <p className="font-mono text-xs font-semibold text-[#A3421E]">
            Information Governance notice
          </p>
          <p className="text-sm text-[#182328] leading-relaxed">
            Do not enter patient-identifiable data (PID) or confidential clinical details into these templates. Data is stored locally in your browser.
          </p>
        </div>
      </div>

      {/* Workspace Action Toolbar */}
      <div className="bg-white border border-[#DDD3C2] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleLoadExample}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md bg-[#FAF6EF] border border-[#DDD3C2] text-[#182328] hover:border-[#0F3D3E] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-[#0F3D3E]" aria-hidden="true" />
            <span>Load Example Data</span>
          </button>

          {!confirmClearOpen ? (
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md bg-white border border-[#DDD3C2] text-[#A3421E] hover:bg-[#F9EFEA] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Clear Form</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#F9EFEA] border border-[#C85A32]">
              <span className="text-xs font-medium text-[#182328]">
                Clear all three templates?
              </span>
              <button
                type="button"
                onClick={handleConfirmClear}
                className="px-2.5 py-1 text-xs font-semibold rounded bg-[#A3421E] text-white hover:bg-[#863416] cursor-pointer"
              >
                Confirm clear
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="px-2.5 py-1 text-xs font-medium rounded bg-white border border-[#DDD3C2] text-[#182328] hover:bg-[#FAF6EF] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
            aria-label="Import QMS JSON file"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md bg-white border border-[#DDD3C2] text-[#182328] hover:bg-[#FAF6EF] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-4 h-4 text-[#43535A]" aria-hidden="true" />
            <span>Import JSON</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md bg-white border border-[#DDD3C2] text-[#182328] hover:bg-[#FAF6EF] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#43535A]" aria-hidden="true" />
            <span>Export JSON</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setPrintMenuOpen((prev) => !prev)}
              aria-expanded={printMenuOpen}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-md bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>

            {printMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-white border border-[#DDD3C2] rounded-lg shadow-md py-1.5 z-20">
                <button
                  type="button"
                  onClick={() => {
                    setPrintMenuOpen(false);
                    onTriggerPrint(activeTab);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#182328] hover:bg-[#FAF6EF] cursor-pointer"
                >
                  <span className="font-medium block">Print active template</span>
                  <span className="text-xs text-[#43535A]">{activeTabMeta.title}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPrintMenuOpen(false);
                    onTriggerPrint('all');
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#182328] hover:bg-[#FAF6EF] border-t border-[#DDD3C2] cursor-pointer"
                >
                  <span className="font-medium block">Print full QMS pack (A4)</span>
                  <span className="text-xs text-[#43535A]">All three templates together</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Inline Feedback Toast/Banner */}
      {statusMessage && (
        <div
          role="status"
          className={`px-4 py-3 rounded-lg border text-sm ${
            statusMessage.type === 'error'
              ? 'bg-[#F9EFEA] border-[#C85A32] text-[#A3421E]'
              : 'bg-[#EDF3EF] border-[#3D6B52]/40 text-[#2F5741]'
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {/* Shared Team Header */}
      <section
        aria-label="Shared Team Header"
        className="bg-[#F3ECE0] border border-[#DDD3C2] rounded-xl p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div>
            <label
              htmlFor="team-service-name"
              className="block font-mono text-xs text-[#43535A] mb-1.5"
            >
              Service / Team Name
            </label>
            <input
              id="team-service-name"
              type="text"
              value={workspace.teamHeader.serviceName}
              onChange={(e) => updateTeamHeader('serviceName', e.target.value)}
              placeholder="e.g. Brent Community Mental Health Hub"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60"
            />
          </div>
          <div>
            <label
              htmlFor="team-lead-name"
              className="block font-mono text-xs text-[#43535A] mb-1.5"
            >
              Clinical / Operational Lead
            </label>
            <input
              id="team-lead-name"
              type="text"
              value={workspace.teamHeader.leadName}
              onChange={(e) => updateTeamHeader('leadName', e.target.value)}
              placeholder="e.g. Service Manager & Matron"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60"
            />
          </div>
          <div>
            <label
              htmlFor="team-review-date"
              className="block font-mono text-xs text-[#43535A] mb-1.5"
            >
              Review Date
            </label>
            <input
              id="team-review-date"
              type="date"
              value={workspace.teamHeader.reviewDate}
              onChange={(e) => updateTeamHeader('reviewDate', e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DDD3C2] rounded-md text-[#182328] tabular-nums"
            />
          </div>
        </div>
      </section>

      {/* Three Template Tabs */}
      <div
        role="tablist"
        aria-label="QMS Templates"
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        {TAB_CONFIG.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-white border-[#0F3D3E] shadow-xs'
                  : 'bg-[#FAF6EF] border-[#DDD3C2] hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-xs text-[#43535A]">{tab.number}</span>
                <span
                  className="font-mono text-xs font-semibold"
                  style={{ color: tab.textInkHex }}
                >
                  {tab.disciplineLabel}
                </span>
              </div>
              <p className="font-serif text-base font-semibold text-[#182328]">
                {tab.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Template Body */}
      <div className="bg-white border border-[#DDD3C2] rounded-xl overflow-hidden">
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: activeTabMeta.accentHex }}
        />

        {/* TEMPLATE 1: LOCAL SERVICE QUALITY PLAN */}
        {activeTab === 'plan' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-[#DDD3C2] pb-4">
              <p className="font-mono text-xs text-[#0F3D3E]">
                Template 1 · Quality Planning
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#182328]">
                Local Service Quality Plan
              </h2>
              <p className="text-sm text-[#43535A]">
                A concise one-page anchor setting out what good care looks like for your population before daily routines are built around it.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div>
                <label
                  htmlFor="qp-purpose"
                  className="block text-sm font-semibold text-[#182328]"
                >
                  Service purpose & scope
                </label>
                <p className="text-xs text-[#43535A] mb-2">
                  Population served, referral boundaries, and core clinical outcome.
                </p>
                <textarea
                  id="qp-purpose"
                  rows={3}
                  value={workspace.qualityPlan.purposeAndScope}
                  onChange={(e) =>
                    updateQualityPlan('purposeAndScope', e.target.value)
                  }
                  placeholder="Describe who the service supports and the core clinical or wellbeing outcomes it exists to deliver..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60 leading-relaxed"
                />
              </div>

              <div>
                <label
                  htmlFor="qp-su-input"
                  className="block text-sm font-semibold text-[#182328]"
                >
                  Service user & carer input
                </label>
                <p className="text-xs text-[#43535A] mb-2">
                  How lived experience, complaints, or co-production shaped what good looks like.
                </p>
                <textarea
                  id="qp-su-input"
                  rows={3}
                  value={workspace.qualityPlan.serviceUserInput}
                  onChange={(e) =>
                    updateQualityPlan('serviceUserInput', e.target.value)
                  }
                  placeholder="Summarise feedback from service users, carers, or Experts by Experience—including reasonable adjustments..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60 leading-relaxed"
                />
              </div>

              <div>
                <label
                  htmlFor="qp-standards"
                  className="block text-sm font-semibold text-[#182328]"
                >
                  Core standards
                </label>
                <p className="text-xs text-[#43535A] mb-2">
                  Relevant NICE guidelines, statutory duties, CQC expectations, or CNWL ACE standards.
                </p>
                <textarea
                  id="qp-standards"
                  rows={3}
                  value={workspace.qualityPlan.coreStandards}
                  onChange={(e) =>
                    updateQualityPlan('coreStandards', e.target.value)
                  }
                  placeholder="List key clinical, accessibility, and turnaround standards..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60 leading-relaxed"
                />
              </div>

              {/* Structured 3 to 5 Key Measures */}
              <div className="space-y-3 border-t border-b border-[#DDD3C2] py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#182328]">
                      Key measures (3 to 5 max)
                    </h3>
                    <p className="text-xs text-[#43535A]">
                      Weekly or monthly indicators covering safety, flow, clinical effectiveness, and equity.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#43535A] tabular-nums">
                    {workspace.qualityPlan.keyMeasures.length} of 5 measures
                  </span>
                </div>

                <div className="space-y-2.5">
                  {workspace.qualityPlan.keyMeasures.map((measure, idx) => (
                    <div key={idx} className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#0F3D3E] w-6 tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <input
                        type="text"
                        aria-label={`Key measure ${idx + 1}`}
                        value={measure}
                        onChange={(e) => updateMeasureItem(idx, e.target.value)}
                        placeholder={
                          idx === 0
                            ? 'e.g. Urgent referrals triaged within 4 hours (weekly %)'
                            : idx === 1
                              ? 'e.g. Did Not Attend (DNA) rate overall and by adjustment flag (monthly %)'
                              : 'e.g. Patient-reported experience or clinical outcome indicator'
                        }
                        className="flex-1 px-3.5 py-2 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60"
                      />
                      {workspace.qualityPlan.keyMeasures.length > 3 && (
                        <button
                          type="button"
                          onClick={() => removeMeasureItem(idx)}
                          aria-label={`Remove measure ${idx + 1}`}
                          className="p-2 text-[#43535A] hover:text-[#A3421E] rounded-md hover:bg-[#F9EFEA] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {workspace.qualityPlan.keyMeasures.length < 5 && (
                  <button
                    type="button"
                    onClick={addMeasureItem}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D3E] hover:text-[#0A2B2C] cursor-pointer pt-1"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add measure (up to 5)</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="qp-bottlenecks"
                    className="block text-sm font-semibold text-[#182328]"
                  >
                    Known bottlenecks & risks
                  </label>
                  <p className="text-xs text-[#43535A] mb-2">
                    Where variation, handover friction, or demand spikes routinely occur.
                  </p>
                  <textarea
                    id="qp-bottlenecks"
                    rows={3}
                    value={workspace.qualityPlan.bottlenecksAndRisks}
                    onChange={(e) =>
                      updateQualityPlan('bottlenecksAndRisks', e.target.value)
                    }
                    placeholder="e.g. Monday referral spikes, fragmented GP medication histories, night-shift handover handoffs..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60 leading-relaxed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qp-rhythm"
                    className="block text-sm font-semibold text-[#182328]"
                  >
                    Review rhythm
                  </label>
                  <p className="text-xs text-[#43535A] mb-2">
                    When the team reviews live control data and updates this plan.
                  </p>
                  <textarea
                    id="qp-rhythm"
                    rows={3}
                    value={workspace.qualityPlan.reviewRhythm}
                    onChange={(e) =>
                      updateQualityPlan('reviewRhythm', e.target.value)
                    }
                    placeholder="e.g. Daily 09:30 huddle; monthly 20-minute QMS team review; quarterly peer assurance check..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60 leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TEMPLATE 2: DAILY QUALITY CONTROL & ESCALATION MATRIX */}
        {activeTab === 'control' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD3C2] pb-4">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#A3421E]">
                  Template 2 · Quality Control
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#182328]">
                  Daily Quality Control & Escalation Matrix
                </h2>
                <p className="text-sm text-[#43535A]">
                  Agree what normal looks like for each core daily process so shift leads spot variation early and act immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={addControlRow}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md bg-[#0F3D3E] text-[#FAF6EF] hover:bg-[#0A2B2C] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add process row</span>
              </button>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto border border-[#DDD3C2] rounded-lg">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#0F3D3E] text-[#FAF6EF]">
                    <th className="p-3 font-mono text-xs font-medium w-[19%]">
                      Core process
                    </th>
                    <th className="p-3 font-mono text-xs font-medium w-[17%]">
                      Check & frequency
                    </th>
                    <th className="p-3 font-mono text-xs font-medium w-[20%]">
                      In-control standard
                    </th>
                    <th className="p-3 font-mono text-xs font-medium w-[20%]">
                      Immediate local action
                    </th>
                    <th className="p-3 font-mono text-xs font-medium w-[20%]">
                      Escalation trigger & owner
                    </th>
                    <th className="p-3 w-[4%]" aria-label="Row actions" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD3C2]">
                  {/* Pre-populated Read-Only Example Row */}
                  <tr className="bg-[#F3ECE0]/60 text-[#43535A]">
                    <td className="p-3 align-top font-medium text-[#182328]">
                      {READ_ONLY_CONTROL_EXAMPLE.coreProcess}
                      <span className="block font-mono text-[11px] text-[#43535A] mt-0.5">
                        Read-only reference
                      </span>
                    </td>
                    <td className="p-3 align-top text-xs leading-relaxed">
                      {READ_ONLY_CONTROL_EXAMPLE.checkFrequency}
                    </td>
                    <td className="p-3 align-top text-xs leading-relaxed">
                      {READ_ONLY_CONTROL_EXAMPLE.inControlStandard}
                    </td>
                    <td className="p-3 align-top text-xs leading-relaxed">
                      {READ_ONLY_CONTROL_EXAMPLE.immediateLocalAction}
                    </td>
                    <td className="p-3 align-top text-xs leading-relaxed">
                      {READ_ONLY_CONTROL_EXAMPLE.escalationTriggerOwner}
                    </td>
                    <td className="p-3 align-top" />
                  </tr>

                  {/* Dynamic User Rows */}
                  {workspace.controlMatrix.map((row, rowIdx) => (
                    <tr key={row.id} className="bg-white">
                      <td className="p-2.5 align-top">
                        <textarea
                          rows={2}
                          aria-label={`Row ${rowIdx + 1} Core process`}
                          value={row.coreProcess}
                          onChange={(e) =>
                            updateControlRow(row.id, 'coreProcess', e.target.value)
                          }
                          placeholder="e.g. Clinic booking flags"
                          className="w-full p-2 text-xs bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded text-[#182328] placeholder:text-[#43535A]/60"
                        />
                      </td>
                      <td className="p-2.5 align-top">
                        <textarea
                          rows={2}
                          aria-label={`Row ${rowIdx + 1} Check and frequency`}
                          value={row.checkFrequency}
                          onChange={(e) =>
                            updateControlRow(row.id, 'checkFrequency', e.target.value)
                          }
                          placeholder="e.g. Daily 08:45 check"
                          className="w-full p-2 text-xs bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded text-[#182328] placeholder:text-[#43535A]/60"
                        />
                      </td>
                      <td className="p-2.5 align-top">
                        <textarea
                          rows={2}
                          aria-label={`Row ${rowIdx + 1} In-control standard`}
                          value={row.inControlStandard}
                          onChange={(e) =>
                            updateControlRow(
                              row.id,
                              'inControlStandard',
                              e.target.value
                            )
                          }
                          placeholder="e.g. 100% flags ready before clinic"
                          className="w-full p-2 text-xs bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded text-[#182328] placeholder:text-[#43535A]/60"
                        />
                      </td>
                      <td className="p-2.5 align-top">
                        <textarea
                          rows={2}
                          aria-label={`Row ${rowIdx + 1} Immediate local action`}
                          value={row.immediateLocalAction}
                          onChange={(e) =>
                            updateControlRow(
                              row.id,
                              'immediateLocalAction',
                              e.target.value
                            )
                          }
                          placeholder="e.g. Reallocate quiet room"
                          className="w-full p-2 text-xs bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded text-[#182328] placeholder:text-[#43535A]/60"
                        />
                      </td>
                      <td className="p-2.5 align-top">
                        <textarea
                          rows={2}
                          aria-label={`Row ${rowIdx + 1} Escalation trigger and owner`}
                          value={row.escalationTriggerOwner}
                          onChange={(e) =>
                            updateControlRow(
                              row.id,
                              'escalationTriggerOwner',
                              e.target.value
                            )
                          }
                          placeholder="e.g. Unresolved gap -> Service Lead"
                          className="w-full p-2 text-xs bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded text-[#182328] placeholder:text-[#43535A]/60"
                        />
                      </td>
                      <td className="p-2.5 align-top text-center">
                        <button
                          type="button"
                          onClick={() => deleteControlRow(row.id)}
                          aria-label={`Delete process row ${rowIdx + 1}`}
                          className="p-1.5 text-[#43535A] hover:text-[#A3421E] hover:bg-[#F9EFEA] rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile / Tablet Stacked Cards View */}
            <div className="lg:hidden space-y-4">
              {/* Read-only Example Card */}
              <div className="bg-[#F3ECE0]/70 border border-[#DDD3C2] rounded-lg p-4 space-y-2 text-xs">
                <p className="font-mono text-[11px] text-[#43535A]">
                  Read-only reference row
                </p>
                <p className="text-sm font-semibold text-[#182328]">
                  {READ_ONLY_CONTROL_EXAMPLE.coreProcess}
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[#43535A]">
                  <div>
                    <dt className="font-semibold text-[#182328]">Check & frequency</dt>
                    <dd>{READ_ONLY_CONTROL_EXAMPLE.checkFrequency}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#182328]">In-control standard</dt>
                    <dd>{READ_ONLY_CONTROL_EXAMPLE.inControlStandard}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#182328]">Immediate local action</dt>
                    <dd>{READ_ONLY_CONTROL_EXAMPLE.immediateLocalAction}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#182328]">Escalation trigger & owner</dt>
                    <dd>{READ_ONLY_CONTROL_EXAMPLE.escalationTriggerOwner}</dd>
                  </div>
                </dl>
              </div>

              {workspace.controlMatrix.map((row, idx) => (
                <div
                  key={row.id}
                  className="bg-white border border-[#DDD3C2] rounded-lg p-4 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-[#DDD3C2] pb-2">
                    <span className="font-mono text-xs text-[#0F3D3E]">
                      Local Process 0{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteControlRow(row.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#A3421E] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#182328] mb-1">
                        Core process
                      </label>
                      <input
                        type="text"
                        value={row.coreProcess}
                        onChange={(e) =>
                          updateControlRow(row.id, 'coreProcess', e.target.value)
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#182328] mb-1">
                        Check & frequency
                      </label>
                      <input
                        type="text"
                        value={row.checkFrequency}
                        onChange={(e) =>
                          updateControlRow(row.id, 'checkFrequency', e.target.value)
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#182328] mb-1">
                        In-control standard
                      </label>
                      <input
                        type="text"
                        value={row.inControlStandard}
                        onChange={(e) =>
                          updateControlRow(
                            row.id,
                            'inControlStandard',
                            e.target.value
                          )
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#182328] mb-1">
                        Immediate local action
                      </label>
                      <input
                        type="text"
                        value={row.immediateLocalAction}
                        onChange={(e) =>
                          updateControlRow(
                            row.id,
                            'immediateLocalAction',
                            e.target.value
                          )
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#182328] mb-1">
                        Escalation trigger & owner
                      </label>
                      <input
                        type="text"
                        value={row.escalationTriggerOwner}
                        onChange={(e) =>
                          updateControlRow(
                            row.id,
                            'escalationTriggerOwner',
                            e.target.value
                          )
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TEMPLATE 3: LOCAL PDSA TESTING RECORD */}
        {activeTab === 'pdsa' && (
          <div className="p-6 sm:p-8 space-y-7">
            <div className="space-y-1 border-b border-[#DDD3C2] pb-4">
              <p className="font-mono text-xs text-[#2F5741]">
                Template 3 · Quality Improvement (When daily control is not enough)
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#182328]">
                Local PDSA Testing Record
              </h2>
              <p className="text-sm text-[#43535A]">
                Test a change on a small scale—one clinic list, one shift, or one cohort—before rolling it out across the whole service. Keep cycles short, usually one to two weeks.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label
                  htmlFor="pdsa-aim"
                  className="block text-sm font-semibold text-[#182328]"
                >
                  Aim
                </label>
                <p className="text-xs text-[#43535A] mb-2">
                  What specific problem are we solving, by how much, and by when?
                </p>
                <textarea
                  id="pdsa-aim"
                  rows={2}
                  value={workspace.pdsaRecord.aim}
                  onChange={(e) => updatePdsaField('aim', e.target.value)}
                  placeholder="e.g. Reduce missed first appointments on Tuesday clinics from 19% to below 12% within 6 weeks..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60"
                />
              </div>

              <div>
                <label
                  htmlFor="pdsa-plan"
                  className="block text-sm font-semibold text-[#182328]"
                >
                  Plan
                </label>
                <p className="text-xs text-[#43535A] mb-2">
                  Exact change to test, with whom, on what scale, and what you predict will happen.
                </p>
                <textarea
                  id="pdsa-plan"
                  rows={3}
                  value={workspace.pdsaRecord.plan}
                  onChange={(e) => updatePdsaField('plan', e.target.value)}
                  placeholder="Specify the small-scale cohort, who is involved, start/end dates, and your prediction..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60"
                />
              </div>

              {/* Measure Section + Built-In Guidance Cards */}
              <div className="border-t border-b border-[#DDD3C2] py-6 space-y-5">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#182328]">
                    Measure (Practical measurement rule of thumb)
                  </h3>
                  <p className="text-xs text-[#43535A]">
                    Define one main measure of success alongside a process check and a balancing measure for unintended impact.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {/* Outcome Measure Card */}
                  <div className="bg-[#FAF6EF] border border-[#DDD3C2] rounded-lg p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="pdsa-outcome"
                        className="block font-serif text-base font-semibold text-[#0F3D3E]"
                      >
                        Outcome Measure
                      </label>
                      <p className="text-xs text-[#43535A] leading-relaxed">
                        Shows whether care actually improved for the patient (e.g. DNA rate, waiting time, missed doses, patient-reported experience).
                      </p>
                    </div>
                    <textarea
                      id="pdsa-outcome"
                      rows={3}
                      value={workspace.pdsaRecord.measureOutcome}
                      onChange={(e) =>
                        updatePdsaField('measureOutcome', e.target.value)
                      }
                      placeholder="Your primary outcome measure..."
                      className="w-full p-2.5 text-xs bg-white border border-[#DDD3C2] rounded text-[#182328] placeholder:text-[#43535A]/60"
                    />
                  </div>

                  {/* Process Measure Card */}
                  <div className="bg-[#FAF6EF] border border-[#DDD3C2] rounded-lg p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="pdsa-process"
                        className="block font-serif text-base font-semibold text-[#2F5741]"
                      >
                        Process Measure
                      </label>
                      <p className="text-xs text-[#43535A] leading-relaxed">
                        Checks whether the reliable step is happening consistently (e.g. % of eligible patients with an active Reasonable Adjustment Flag).
                      </p>
                    </div>
                    <textarea
                      id="pdsa-process"
                      rows={3}
                      value={workspace.pdsaRecord.measureProcess}
                      onChange={(e) =>
                        updatePdsaField('measureProcess', e.target.value)
                      }
                      placeholder="Your process reliability measure..."
                      className="w-full p-2.5 text-xs bg-white border border-[#DDD3C2] rounded text-[#182328] placeholder:text-[#43535A]/60"
                    />
                  </div>

                  {/* Balancing Measure Card */}
                  <div className="bg-[#FAF6EF] border border-[#DDD3C2] rounded-lg p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="pdsa-balancing"
                        className="block font-serif text-base font-semibold text-[#A3421E]"
                      >
                        Balancing Measure
                      </label>
                      <p className="text-xs text-[#43535A] leading-relaxed">
                        Guards against fixing one part of the system while overloading another (e.g. admin call volume, overtime hours, or delays elsewhere).
                      </p>
                    </div>
                    <textarea
                      id="pdsa-balancing"
                      rows={3}
                      value={workspace.pdsaRecord.measureBalancing}
                      onChange={(e) =>
                        updatePdsaField('measureBalancing', e.target.value)
                      }
                      placeholder="Your balancing safeguard measure..."
                      className="w-full p-2.5 text-xs bg-white border border-[#DDD3C2] rounded text-[#182328] placeholder:text-[#43535A]/60"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="pdsa-do"
                    className="block text-sm font-semibold text-[#182328]"
                  >
                    Do
                  </label>
                  <p className="text-xs text-[#43535A] mb-2">
                    What actually happened during the test, including unexpected barriers or adjustments.
                  </p>
                  <textarea
                    id="pdsa-do"
                    rows={4}
                    value={workspace.pdsaRecord.doNotes}
                    onChange={(e) => updatePdsaField('doNotes', e.target.value)}
                    placeholder="Record real-world observations from running the small test..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pdsa-study"
                    className="block text-sm font-semibold text-[#182328]"
                  >
                    Study
                  </label>
                  <p className="text-xs text-[#43535A] mb-2">
                    Compare actual data with your prediction. What did staff and patients say?
                  </p>
                  <textarea
                    id="pdsa-study"
                    rows={4}
                    value={workspace.pdsaRecord.studyNotes}
                    onChange={(e) => updatePdsaField('studyNotes', e.target.value)}
                    placeholder="Summarise data changes and feedback from both service users and staff..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60"
                  />
                </div>
              </div>

              {/* Act Stage */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <label
                      htmlFor="pdsa-act"
                      className="block text-sm font-semibold text-[#182328]"
                    >
                      Act
                    </label>
                    <p className="text-xs text-[#43535A]">
                      Adopt, adapt, or abandon? Record how a successful change will be embedded into routine Quality Control.
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label="Act decision"
                    className="inline-flex items-center p-1 bg-[#F3ECE0] border border-[#DDD3C2] rounded-lg"
                  >
                    {(['adopt', 'adapt', 'abandon'] as const).map((choice) => {
                      const isSelected = workspace.pdsaRecord.actDecision === choice;
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() =>
                            updatePdsaField(
                              'actDecision',
                              isSelected ? '' : choice
                            )
                          }
                          className={`px-3 py-1.5 text-xs font-semibold capitalize rounded-md transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0F3D3E] text-[#FAF6EF]'
                              : 'text-[#43535A] hover:text-[#182328]'
                          }`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <textarea
                  id="pdsa-act"
                  rows={3}
                  value={workspace.pdsaRecord.actNotes}
                  onChange={(e) => updatePdsaField('actNotes', e.target.value)}
                  placeholder="Describe next steps, who owns updating the SOP or huddle board, and when you will verify sustained adherence..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EF]/50 border border-[#DDD3C2] rounded-md text-[#182328] placeholder:text-[#43535A]/60"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Subtle Tip Footer for SharePoint / Teams workflow */}
      <div className="text-xs text-[#43535A]">
        <p>
          Tip: Changes save automatically in this browser. To share with colleagues or move to another Trust workstation, use <strong>Export JSON</strong> and save the file to your team’s SharePoint or Teams folder.
        </p>
      </div>
    </div>
  );
};
