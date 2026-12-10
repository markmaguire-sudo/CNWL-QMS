import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { OverviewSection } from './components/OverviewSection';
import { DiagnosticSection } from './components/DiagnosticSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { WorkspaceSection } from './components/WorkspaceSection';
import { ScenariosSection } from './components/ScenariosSection';
import { SupportSection } from './components/SupportSection';
import { PrintPack } from './components/PrintPack';
import { EMPTY_WORKSPACE_STATE } from './data/qmsData';
import {
  NavSection,
  WorkspaceState,
  WorkspaceTemplateTab,
} from './types/qms';

const STORAGE_KEY = 'cnwl_qms_local_workspace_v1';

function loadSavedWorkspace(): WorkspaceState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_WORKSPACE_STATE;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      parsed.teamHeader &&
      parsed.qualityPlan &&
      Array.isArray(parsed.controlMatrix) &&
      parsed.pdsaRecord
    ) {
      return parsed as WorkspaceState;
    }
  } catch {
    // Fall back cleanly if localStorage is unavailable or malformed
  }
  return EMPTY_WORKSPACE_STATE;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [activeWorkspaceTab, setActiveWorkspaceTab] =
    useState<WorkspaceTemplateTab>('plan');
  const [workspace, setWorkspace] = useState<WorkspaceState>(() =>
    loadSavedWorkspace()
  );
  const [lastSavedLabel, setLastSavedLabel] = useState<string>('Saved locally');
  const [printScope, setPrintScope] = useState<'all' | WorkspaceTemplateTab>('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
      if (workspace.updatedAt) {
        const timeStr = new Date(workspace.updatedAt).toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
        });
        setLastSavedLabel(`Saved locally · ${timeStr}`);
      } else {
        setLastSavedLabel('Saved locally');
      }
    } catch {
      setLastSavedLabel('Local browser storage unavailable');
    }
  }, [workspace]);

  const handleOpenTemplate = (tab: WorkspaceTemplateTab) => {
    setActiveWorkspaceTab(tab);
    setActiveSection('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTriggerPrint = (scope: 'all' | WorkspaceTemplateTab) => {
    setPrintScope(scope);
    // Allow React to render the chosen print scope before invoking browser print dialog
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EF] text-[#182328]">
      <Header activeSection={activeSection} onNavigate={setActiveSection} />

      <main className="no-print flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeSection === 'overview' && (
          <OverviewSection
            onNavigate={setActiveSection}
            onOpenTemplate={handleOpenTemplate}
          />
        )}

        {activeSection === 'diagnostic' && (
          <DiagnosticSection onOpenTemplate={handleOpenTemplate} />
        )}

        {activeSection === 'case-studies' && (
          <CaseStudiesSection onOpenTemplate={handleOpenTemplate} />
        )}

        {activeSection === 'workspace' && (
          <WorkspaceSection
            workspace={workspace}
            activeTab={activeWorkspaceTab}
            lastSavedLabel={lastSavedLabel}
            onTabChange={setActiveWorkspaceTab}
            onChange={setWorkspace}
            onTriggerPrint={handleTriggerPrint}
          />
        )}

        {activeSection === 'scenarios' && (
          <ScenariosSection onOpenTemplate={handleOpenTemplate} />
        )}

        {activeSection === 'support' && (
          <SupportSection onOpenTemplate={handleOpenTemplate} />
        )}
      </main>

      {/* Clean A4 Print Representation (rendered only when printing) */}
      <PrintPack workspace={workspace} printScope={printScope} />

      {/* Quiet Institutional Footer */}
      <footer className="no-print border-t border-[#DDD3C2] bg-[#F3ECE0]/60 mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#43535A]">
          <div className="space-y-1">
            <p className="font-medium text-[#182328]">
              Central and North West London NHS Foundation Trust · Quality Management System (QMS) Local Development Hub
            </p>
            <p>
              Supporting local teams alongside Achieving Clinical Excellence (ACE). Workspace drafts remain in your browser—never enter patient-identifiable data.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveSection('support');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#0F3D3E] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              CNWL Support Directory
            </button>
            <a
              href="/assets/aistudio/CNWL_QMS_Staff_Booklet_80769de3.pdf"
              download="CNWL_QMS_Staff_Booklet.pdf"
              className="hover:text-[#0F3D3E] underline underline-offset-4 whitespace-nowrap"
            >
              Staff Field Guide PDF
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
