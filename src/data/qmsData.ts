import {
  CaseStudy,
  ControlMatrixRow,
  DiagnosticSituation,
  PracticeScenario,
  QmsDisciplineId,
  QmsElement,
  ServicePillar,
  SupportContact,
  TriageQuestion,
  WorkspaceState,
} from '../types/qms';

export const CNWL_SERVICES = [
  'Mental Health Services',
  'Community Physical Health',
  'Sexual Health and HIV',
  'Addictions Services',
  'Health and Justice',
  'Learning Disabilities and Neurodiversity',
];

export const QMS_ELEMENTS: Record<QmsDisciplineId, QmsElement> = {
  planning: {
    id: 'planning',
    number: '01',
    title: 'Quality Planning',
    shortLabel: 'Planning',
    accentHex: '#0F3D3E',
    textInkHex: '#0F3D3E',
    softTintBg: '#EBF2F2',
    corePurpose:
      'Defining what service users and carers need, and designing pathways, roles, clinical standards, and 3 to 5 meaningful measures before delivery begins.',
    typicalActivities: [
      'Co-producing service expectations and reasonable adjustments with service users and carers',
      'Mapping end-to-end referral, assessment, treatment, and discharge pathways',
      'Clarifying shift roles, handover ownership, and NICE or statutory clinical standards',
      'Agreeing 3 to 5 concise team measures covering safety, flow, clinical effectiveness, and equity',
    ],
    whenMissingWarning:
      'When Quality Planning is skipped, teams open clinics or launch pathways with blurred ownership and unmeasured demand. Staff absorb design flaws through workarounds, and service users experience avoidable gaps between teams.',
    cnwlExample:
      'Agreeing a single referral inbox and a 24-hour high-risk medicines reconciliation standard before a community and prison interface pathway goes live.',
    recommendedTemplate: 'plan',
    templateLabel: 'Local Service Quality Plan',
  },
  control: {
    id: 'control',
    number: '02',
    title: 'Quality Control',
    shortLabel: 'Control',
    accentHex: '#C85A32',
    textInkHex: '#A3421E',
    softTintBg: '#F9EFEA',
    corePurpose:
      'Managing day-to-day delivery so processes stay stable, variation is spotted early on shift, and immediate local adjustments keep care reliable.',
    typicalActivities: [
      'Running brief, structured daily safety or operational huddles against clear standards',
      'Maintaining practical Standard Operating Procedures (SOPs) and visual management boards',
      'Checking live caseload or referral dashboards at fixed points during the shift',
      'Acting on clear, pre-agreed escalation triggers when workload or risk crosses a threshold',
    ],
    whenMissingWarning:
      'When Quality Control is weak, daily care depends on who happens to be on shift. Teams lurch between quiet spells and sudden firefighting, and improvement projects collapse because everyday routines are too erratic to hold a change.',
    cnwlExample:
      'Checking the triage queue at the 09:30 huddle and reallocating a duty clinician for 90 minutes whenever unscreened urgent referrals approach the 4-hour threshold.',
    recommendedTemplate: 'control',
    templateLabel: 'Daily Quality Control & Escalation Matrix',
  },
  improvement: {
    id: 'improvement',
    number: '03',
    title: 'Quality Improvement',
    shortLabel: 'Improvement',
    accentHex: '#3D6B52',
    textInkHex: '#2F5741',
    softTintBg: '#EDF3EF',
    corePurpose:
      'Using structured methods to redesign a process or test new ways of working when routine daily control is stable yet still cannot meet service user need.',
    typicalActivities: [
      'Running short Plan–Do–Study–Act (PDSA) tests on one clinic list, shift, or patient cohort',
      'Conducting root cause analysis and pathway mapping with patients and frontline staff',
      'Testing workflow, communication, or digital changes at small scale before wider rollout',
      'Tracking outcome, process, and balancing measures together over time',
    ],
    whenMissingWarning:
      'When Quality Improvement is absent, teams stay stuck managing chronic problems—like stubbornly high DNA rates or recurring waiting list delays—through repeated reminder emails and extra effort that never alters the underlying system.',
    cnwlExample:
      'Testing an accessible 48-hour SMS reminder and quiet waiting option on one clinic list for two weeks, tracking both DNA reduction and reception call volume.',
    recommendedTemplate: 'pdsa',
    templateLabel: 'Local PDSA Testing Record',
  },
  assurance: {
    id: 'assurance',
    number: '04',
    title: 'Quality Assurance',
    shortLabel: 'Assurance',
    accentHex: '#C88A2B',
    textInkHex: '#825610',
    softTintBg: '#F9F3E6',
    corePurpose:
      'Periodically verifying that the local system is working as intended in everyday practice, and confirming that agreed improvements have genuinely held over time.',
    typicalActivities: [
      'Completing focused 15- to 20-record sample clinical audits rather than exhaustive checklists',
      'Running constructive peer reviews across wards, clinics, or neighbouring teams',
      'Reviewing incident and complaint themes to check whether actions truly prevented recurrence',
      'Aligning local evidence with divisional governance, NICE guidance, and CQC expectations',
    ],
    whenMissingWarning:
      'When Quality Assurance is missing or treated as box-ticking, teams assume a policy change is embedded when night shifts or busy clinics have quietly drifted back to old habits—leaving risks unseen until an incident occurs.',
    cnwlExample:
      'Running a monthly 20-patient sample audit of medicines reconciliation timeliness and accuracy across two quarters to verify missed doses stay reduced.',
    recommendedTemplate: 'control',
    templateLabel: 'Daily Quality Control & Escalation Matrix',
  },
};

export const QMS_ELEMENT_ORDER: QmsDisciplineId[] = [
  'planning',
  'control',
  'improvement',
  'assurance',
];

export const SERVICE_DEVELOPMENT_PILLARS: ServicePillar[] = [
  {
    number: '01',
    title: 'A shared view of priorities',
    description:
      'Instead of tracking dozens of disconnected performance metrics, teams agree a concise set of 3 to 5 measures covering safety, clinical effectiveness, patient experience, and flow. Administrative and clinical colleagues see how their work connects.',
  },
  {
    number: '02',
    title: 'Protecting clinical capacity',
    description:
      'Standardising routine tasks through Quality Control cuts avoidable rework, missed handovers, and duplicate data entry. That recovered time creates safe headroom to introduce digital tools, new pathways, or self-management support.',
  },
  {
    number: '03',
    title: 'Proportionate problem-solving',
    description:
      'Not every issue needs a formal project. A rota gap or missing piece of equipment is a Quality Control fix resolved on the day. A persistent backlog or high DNA rate is a system issue calling for structured Quality Improvement.',
  },
  {
    number: '04',
    title: 'Learning over box-ticking',
    description:
      'When teams review live data regularly, assurance stops feeling like an external inspection. Checks confirm whether an action was merely agreed, actually implemented, verified in practice, and sustained over time.',
  },
];

export const DIAGNOSTIC_SITUATIONS: DiagnosticSituation[] = [
  {
    id: 'unscreened-referrals',
    serviceContext: 'Community Mental Health / Duty Desk',
    situation: 'A sudden spike in unscreened referrals due to short-term staff sickness',
    symptomSummary: 'Temporary capacity drop threatening a normally stable daily triage process.',
    discipline: 'control',
    whyItFits:
      'This is acute day-to-day variation, not a broken pathway design. The team needs an immediate operational response on shift to keep urgent referrals safe and prevent a backlog from compounding.',
    practicalResponse:
      'Trigger the agreed huddle escalation rule: reallocate duty clinician cover for 90 minutes, pause non-urgent admin tasks, and review queue clearance at an afternoon check-in.',
    whatToAvoid:
      'Do not launch a multi-week QI project or redesign the referral form for a one-off staffing gap—and avoid relying on unspoken goodwill for someone to stay late.',
    targetTemplate: 'control',
    targetTemplateLabel: 'Daily Quality Control & Escalation Matrix',
  },
  {
    id: 'persistent-dna',
    serviceContext: 'Outpatient / Sexual Health / Neurodiversity Clinic',
    situation: 'High Did Not Attend (DNA) rates persisting for months despite reminder letters',
    symptomSummary: 'Chronic, recurring system issue unaffected by routine reminders.',
    discipline: 'improvement',
    whyItFits:
      'Routine daily control is already running, yet the outcome remains persistently poor. Sending the same letters harder will not shift structural barriers such as inaccessible formats or sensory needs.',
    practicalResponse:
      'Map the booking and attendance pathway with service users, identify root barriers (such as letter readability or clinic waiting environments), and run a focused 2-week PDSA test on one clinic list.',
    whatToAvoid:
      'Avoid sending a knee-jerk "reminder email" to reception staff or imposing stricter discharge rules before understanding why patients are struggling to attend.',
    targetTemplate: 'pdsa',
    targetTemplateLabel: 'Local PDSA Testing Record',
  },
  {
    id: 'night-handover-drift',
    serviceContext: 'Inpatient Ward / Urgent Care',
    situation: 'Uncertainty over whether a new handover protocol is still being followed on night shifts',
    symptomSummary: 'Possible drift in practice weeks after an agreed change was introduced.',
    discipline: 'assurance',
    whyItFits:
      'Before redesigning the protocol or blaming shift teams, you need honest evidence of what is actually happening in practice across different shifts.',
    practicalResponse:
      'Complete a brief 20-record sample audit and peer check across day and night handovers. Share findings openly with the team and adjust daily control prompts if drift or friction is found.',
    whatToAvoid:
      'Do not assume an action recorded in meeting minutes is embedded, and avoid turning the check into a punitive spot-inspection.',
    targetTemplate: 'control',
    targetTemplateLabel: 'Daily Quality Control & Escalation Matrix',
  },
  {
    id: 'new-neighbourhood-clinic',
    serviceContext: 'Community Physical Health / Neighbourhood Hub',
    situation: 'Launching a new neighbourhood clinic or post-diagnostic pathway',
    symptomSummary: 'New service design where roles, standards, and flow must be set upfront.',
    discipline: 'planning',
    whyItFits:
      'Designing reliability before opening prevents the clinic from inheriting fragmented inboxes, unclear triage criteria, or unmanageable caseloads.',
    practicalResponse:
      'Complete a one-page Local Service Quality Plan with service users and admin/clinical staff before opening, defining core standards, handover roles, escalation routes, and 3 to 5 key measures.',
    whatToAvoid:
      'Avoid opening on a tight deadline with an informal "we will sort the admin process once referrals arrive" approach.',
    targetTemplate: 'plan',
    targetTemplateLabel: 'Local Service Quality Plan',
  },
  {
    id: 'inconsistent-booking-routine',
    serviceContext: 'Addictions / Community Clinic',
    situation: 'Each administrator books urgent follow-ups differently depending on who is on duty',
    symptomSummary: 'High day-to-day variation caused by lack of a shared routine.',
    discipline: 'control',
    whyItFits:
      'When the baseline routine shifts every day, you cannot reliably measure performance or test new ideas. Stabilising the shared daily standard comes first.',
    practicalResponse:
      'Co-write a concise one-page booking SOP with admin colleagues, agree an in-control standard, and check exceptions in a two-minute morning huddle.',
    whatToAvoid:
      'Avoid launching a digital self-booking QI trial on top of an unstable manual process—stabilise daily control first.',
    targetTemplate: 'control',
    targetTemplateLabel: 'Daily Quality Control & Escalation Matrix',
  },
  {
    id: 'transfer-meds-delays',
    serviceContext: 'Health and Justice / Community Interface',
    situation: 'Incomplete GP medication summaries repeatedly delaying reconciliation after transfer',
    symptomSummary: 'Stable daily tracker reveals a recurring cross-boundary bottleneck.',
    discipline: 'improvement',
    whyItFits:
      'Daily tracking is already surfacing delays reliably, proving the bottleneck lies in how information is requested and returned across organisational boundaries.',
    practicalResponse:
      'Run a small 3-week PDSA test of a standardised digital GP request template for one transfer cohort, tracking wait times and pharmacy admin effort.',
    whatToAvoid:
      'Avoid relying on individual clinicians chasing practices ad hoc by phone without measuring whether the underlying delay shrinks.',
    targetTemplate: 'pdsa',
    targetTemplateLabel: 'Local PDSA Testing Record',
  },
];

export const TRIAGE_QUESTIONS: Record<string, TriageQuestion> = {
  q1: {
    id: 'q1',
    stepNumber: 1,
    question: 'Are you designing something new, or responding to an existing service process?',
    helperText: 'Start by clarifying whether a pathway already operates day to day.',
    options: [
      {
        label: 'Designing a new clinic, pathway, or major service change',
        detail: 'Delivery has not started yet, or the service scope is being reshaped from scratch.',
        resultDiscipline: 'planning',
        customSummary:
          'When setting up a new clinic or pathway, upfront Quality Planning builds reliability in before the first patient arrives.',
        customResponse:
          'Draft a one-page Local Service Quality Plan with service users, defining scope, core standards, shift ownership, and 3 to 5 clear measures.',
        customAvoid:
          'Avoid rushing to open and leaving referral routing, reasonable adjustments, or handover ownership to be improvised under live pressure.',
      },
      {
        label: 'Working with an existing day-to-day process',
        detail: 'The team is already delivering this pathway or routine.',
        nextStepId: 'q2',
      },
    ],
  },
  q2: {
    id: 'q2',
    stepNumber: 2,
    question: 'Do you know how reliably the process is running across shifts right now?',
    helperText: 'Honest visibility comes before choosing whether to stabilise or redesign.',
    options: [
      {
        label: 'No — we are unsure if agreed standards are actually being followed',
        detail: 'Practice may have drifted on certain shifts, sites, or busy periods, or we have not verified recent changes.',
        resultDiscipline: 'assurance',
        customSummary:
          'When you lack current evidence of real-world adherence, a lightweight Quality Assurance check gives facts before you intervene.',
        customResponse:
          'Carry out a focused 15- to 20-record sample audit or peer observation across shifts, review findings openly with staff, and feed any gaps back into daily control checks.',
        customAvoid:
          'Avoid rewriting policies or emailing reminders before verifying where—and why—practice is actually diverging.',
      },
      {
        label: 'Yes — we can see a clear problem or pressure point',
        detail: 'Huddle data, caseload trackers, or team feedback clearly show what is happening.',
        nextStepId: 'q3',
      },
    ],
  },
  q3: {
    id: 'q3',
    stepNumber: 3,
    question: 'Is this an acute day-to-day disruption, or a chronic problem persisting despite steady routines?',
    helperText: 'This distinction protects clinical time by keeping the response proportionate.',
    options: [
      {
        label: 'Acute disruption or inconsistent daily routine',
        detail: 'Short-term sickness, a sudden referral spike, missing kit, or variation depending on who is on shift.',
        resultDiscipline: 'control',
        customSummary:
          'Immediate operational pressure or inconsistent shift routines require Quality Control—stabilise the daily process before attempting redesign.',
        customResponse:
          'Use your Daily Quality Control & Escalation Matrix: agree what "in control" looks like, build a 2-minute huddle check, and apply a clear reallocation or escalation rule on shift.',
        customAvoid:
          'Avoid starting a formal QI project on top of an unstable daily routine, or sending blanket reminder emails instead of clarifying shift ownership.',
      },
      {
        label: 'Chronic problem persisting despite steady daily control',
        detail: 'Daily checks are in place, yet outcomes (e.g. DNA rates, waiting times, transfer delays) remain stubbornly off target.',
        resultDiscipline: 'improvement',
        customSummary:
          'When a stable routine still cannot deliver the outcomes patients need, structured Quality Improvement lets you test a better design safely.',
        customResponse:
          'Map the bottleneck with staff and service users, then run a time-boxed 1- to 3-week PDSA test on one clinic list or cohort with an outcome, process, and balancing measure.',
        customAvoid:
          'Avoid rolling out an untested change across the whole division overnight, or neglecting a balancing measure to watch for unintended workload shifts.',
      },
    ],
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'outpatient-dna',
    number: 'Case Study 01',
    serviceSetting: 'Outpatient / Sexual Health & HIV',
    title: 'Reducing missed appointments and improving reasonable adjustments',
    challengeSummary:
      'A busy clinic saw Did Not Attend (DNA) rates stay above 18% for six months, with disproportionately higher rates among neurodivergent patients and people with learning disabilities. Generic reminder letters and quarterly reviews had made little difference.',
    steps: [
      {
        discipline: 'planning',
        headline: 'Co-designing standards around patient barriers',
        narrative:
          'Reviewed six months of clinic attendance data alongside service users. Found standard appointment letters were dense and hard to follow, and sensory or longer-slot needs were rarely captured before arrival. Agreed a clear local standard: record Reasonable Adjustment Flags on the EHR and confirm preferred contact method at booking.',
        keyAction: 'EHR Reasonable Adjustment Flag standard agreed with service users.',
      },
      {
        discipline: 'control',
        headline: 'Embedding a two-minute morning huddle check',
        narrative:
          'Added a brief two-minute check to the morning clinic huddle to scan the day’s list for active adjustment flags, interpreter requirements, and extended slots. Agreed a consistent, respectful booking script so reception colleagues asked about adjustments routinely rather than ad hoc.',
        keyAction: 'Daily huddle scan for active flags and consistent reception script.',
      },
      {
        discipline: 'improvement',
        headline: 'Two-week PDSA test on one clinic list',
        narrative:
          'With booking routines stable, the team ran a two-week PDSA test on one clinic list using an accessible 48-hour SMS reminder with one-tap confirm/reschedule and a quiet waiting option. Tracked DNA rates alongside reception call volume as a balancing measure: DNAs fell from 19% to 11% with no additional admin workload.',
        keyAction: 'Accessible 48-hour SMS + quiet waiting test (DNA 19% to 11%).',
      },
      {
        discipline: 'assurance',
        headline: 'Verifying reliability during busy periods',
        narrative:
          'Once adopted clinic-wide, the team tracked flag completeness and DNA rates monthly on the divisional dashboard, backed by a brief quarterly patient experience audit to verify quiet waiting arrangements genuinely held during peak demand.',
        keyAction: 'Monthly dashboard tracking + quarterly patient experience check.',
      },
    ],
    beforeSummary: [
      'DNA rates stuck above 18% for six months, highest among neurodivergent and LD patients',
      'Generic text-heavy letters sent without checking preferred contact format',
      'Reasonable adjustment needs discovered late at reception or missed entirely',
      'Quarterly performance reviews noted the figure without changing daily workflow',
    ],
    afterSummary: [
      'DNA rate reduced from 19% to 11% with no increase in reception call volume',
      'Accessible 48-hour SMS reminders with one-tap confirm or reschedule',
      'Reasonable Adjustment Flags checked in a 2-minute morning clinic huddle',
      'Quiet waiting options verified quarterly through direct patient feedback',
    ],
    metrics: [
      {
        label: 'Clinic DNA rate',
        before: '19%',
        after: '11%',
        note: '8 percentage point reduction sustained after clinic-wide adoption',
        beforeRatio: 76,
        improvementRatio: 44,
      },
      {
        label: 'Reception admin workload',
        before: 'Baseline',
        after: 'No increase',
        note: 'Tracked as a balancing measure via daily reception call volume',
      },
      {
        label: 'Adjustment flag visibility',
        before: 'Ad hoc',
        after: 'Daily huddle',
        note: 'Checked every morning in 2 minutes before clinic opens',
      },
    ],
    keyTakeaway:
      'Fixing a chronic equity and attendance gap worked because the team stabilised reception booking checks first, tested changes on a single list, and tracked admin workload alongside patient outcomes.',
  },
  {
    id: 'medicines-reconciliation',
    number: 'Case Study 02',
    serviceSetting: 'Community / Health and Justice Interface',
    title: 'Stabilising medicines reconciliation on transfer',
    challengeSummary:
      'A community and prison healthcare interface team experienced recurring delays in medicines reconciliation after transfer or discharge, leading to occasional missed doses of critical medication.',
    steps: [
      {
        discipline: 'planning',
        headline: 'Mapping fragmented handovers into a single route',
        narrative:
          'The clinical lead, pharmacy technician, and service manager mapped the actual transfer handover end to end. They discovered discharge summaries arrived across three separate inboxes with unclear afternoon ownership. Established one single inbox and a clear 24-hour target for high-risk medicines.',
        keyAction: 'Three fragmented inboxes consolidated into one with a 24-hour target.',
      },
      {
        discipline: 'control',
        headline: 'Shared tracker checked at fixed shift handovers',
        narrative:
          'Introduced a shared electronic tracker reviewed at 10:00 and 15:00 handovers. Any patient awaiting reconciliation past 12 hours was flagged immediately so pharmacy or prescribing cover could be prioritised before shift end.',
        keyAction: '10:00 and 15:00 handover checks with an automatic 12-hour flag.',
      },
      {
        discipline: 'improvement',
        headline: 'Three-week PDSA test of a standardised GP request',
        narrative:
          'Once daily tracking was stable, incomplete GP medication histories stood out clearly as the main remaining bottleneck. A three-week PDSA tested a standardised digital request template sent automatically to primary care; average wait for missing histories dropped from 38 hours to 14 hours.',
        keyAction: 'Standardised digital GP request cut average wait from 38h to 14h.',
      },
      {
        discipline: 'assurance',
        headline: 'Monthly sample audits across two quarters',
        narrative:
          'Shifted away from reactive post-incident reviews to a monthly 20-patient sample audit checking both reconciliation timeliness and clinical accuracy, confirming sustained reductions in missed doses across two consecutive quarters.',
        keyAction: 'Monthly 20-patient sample audit sustained over two quarters.',
      },
    ],
    beforeSummary: [
      'Transfer discharge summaries scattered across three separate team inboxes',
      'Unclear afternoon handover ownership leading to overnight waits',
      'Average 38-hour wait for incomplete GP medication histories',
      'Missed critical doses only spotted through reactive incident reviews',
    ],
    afterSummary: [
      'Single consolidated inbox with an agreed 24-hour high-risk reconciliation target',
      'Shared tracker checked at 10:00 and 15:00 with immediate 12-hour escalation flag',
      'Standardised digital GP request template cutting history wait times to 14 hours',
      'Monthly 20-patient sample audit confirming sustained accuracy across two quarters',
    ],
    metrics: [
      {
        label: 'Wait for missing GP history',
        before: '38 hrs',
        after: '14 hrs',
        note: '63% reduction achieved during 3-week PDSA and locked into standard work',
        beforeRatio: 92,
        improvementRatio: 34,
      },
      {
        label: 'Transfer inbox routes',
        before: '3 inboxes',
        after: '1 route',
        note: 'Eliminated ambiguity over afternoon screening ownership',
      },
      {
        label: 'Assurance verification',
        before: 'Reactive',
        after: '20 / month',
        note: 'Sample audit checking timeliness and clinical accuracy across 2 quarters',
      },
    ],
    keyTakeaway:
      'Consolidating fragmented routes and stabilising handover checks made the real cross-boundary bottleneck visible—allowing a simple digital request template to cut waiting times by 24 hours.',
  },
];

export const READ_ONLY_CONTROL_EXAMPLE: ControlMatrixRow = {
  id: 'example-referral-triage',
  coreProcess: 'Example: Referral triage',
  checkFrequency: 'Daily at 09:30 huddle',
  inControlStandard: 'Urgent < 4 hrs; routine < 48 hrs',
  immediateLocalAction: 'Reallocate duty clinician for 90 mins',
  escalationTriggerOwner: 'Urgent > 24 hrs or routine > 5 days -> Team Manager',
};

export const EMPTY_WORKSPACE_STATE: WorkspaceState = {
  version: 1,
  updatedAt: '',
  teamHeader: {
    serviceName: '',
    leadName: '',
    reviewDate: '',
  },
  qualityPlan: {
    purposeAndScope: '',
    serviceUserInput: '',
    coreStandards: '',
    keyMeasures: ['', '', ''],
    bottlenecksAndRisks: '',
    reviewRhythm: '',
  },
  controlMatrix: [
    {
      id: 'row-1',
      coreProcess: '',
      checkFrequency: '',
      inControlStandard: '',
      immediateLocalAction: '',
      escalationTriggerOwner: '',
    },
  ],
  pdsaRecord: {
    aim: '',
    plan: '',
    measureOutcome: '',
    measureProcess: '',
    measureBalancing: '',
    doNotes: '',
    studyNotes: '',
    actDecision: '',
    actNotes: '',
  },
};

export const EXAMPLE_WORKSPACE_STATE: WorkspaceState = {
  version: 1,
  updatedAt: new Date().toISOString(),
  teamHeader: {
    serviceName: 'North West Community Adult Mental Health Hub (Example)',
    leadName: 'Clinical Team Manager & Senior Admin Lead',
    reviewDate: '2026-12-10',
  },
  qualityPlan: {
    purposeAndScope:
      'Provides timely assessment, brief psychological intervention, and care coordination for working-age adults referred from local primary care networks, ensuring safe transitions back to GPs or specialist pathways.',
    serviceUserInput:
      'Two local Experts by Experience reviewed our appointment letters and triage calls. They highlighted unclear waiting expectations and inconsistent recording of communication adjustments (e.g. text preference or quiet waiting rooms).',
    coreStandards:
      'CNWL Achieving Clinical Excellence (ACE) standards; NICE CG136 (Service user experience in adult mental health); urgent referrals screened within 4 hours; routine assessments offered within 28 days; Reasonable Adjustment Flag checked on EHR.',
    keyMeasures: [
      'Urgent referrals triaged within 4 hours (weekly %)',
      'First-appointment DNA rate overall and for patients with adjustment flags (monthly %)',
      'Percentage of active caseload with documented preferred contact & adjustment status (monthly %)',
      'Service user Friends & Family / communication clarity rating (quarterly)',
    ],
    bottlenecksAndRisks:
      'Monday morning referral spikes after weekend primary care closures; short-term duty clinician sickness; inconsistent handover of urgent follow-up actions between clinical and admin teams.',
    reviewRhythm:
      'Daily 09:30 huddle for live flow and risk; monthly 20-minute team QMS review of the 4 core measures; quarterly peer check with neighbouring hub.',
  },
  controlMatrix: [
    {
      id: 'ex-row-1',
      coreProcess: 'Morning clinic list & adjustment flags',
      checkFrequency: 'Daily at 08:45 reception & clinician check',
      inControlStandard: '100% of booked adjustments (interpreter, quiet room, extended slot) confirmed before 09:00',
      immediateLocalAction: 'Reassign Room 2 as quiet space; contact interpreter agency backup desk',
      escalationTriggerOwner: 'Unfilled interpreter or double-booked room -> Clinic Coordinator immediately',
    },
    {
      id: 'ex-row-2',
      coreProcess: 'Post-discharge GP summary dispatch',
      checkFrequency: 'Twice weekly (Tue & Fri 14:00 tracker check)',
      inControlStandard: 'Clinical summary sent to GP within 48 hours of discharge',
      immediateLocalAction: 'Allocate 45-min protected admin slot to clinician with overdue draft',
      escalationTriggerOwner: 'Any high-risk discharge summary > 72 hrs -> Clinical Lead',
    },
  ],
  pdsaRecord: {
    aim: 'Reduce first-assessment DNA rate on Tuesday clinic lists from 19% to below 12% within 6 weeks without increasing reception call volume.',
    plan: 'Test an accessible plain-English 48-hour SMS reminder (with one-tap confirm/rebook reply) and a pre-booking adjustment prompt on Clinic List B (approx. 35 patients over 2 weeks). Prediction: DNA rate drops by at least 5 percentage points and rebooked slots are filled from the short-notice list.',
    measureOutcome: 'Weekly DNA rate (%) on Clinic List B compared against 6-month baseline (19%).',
    measureProcess: 'Percentage of Clinic List B patients with EHR adjustment flag checked and 48-hour SMS sent.',
    measureBalancing: 'Daily inbound reception phone calls and admin time spent manually rebooking slots.',
    doNotes:
      'Ran across 2 Tuesday clinics (34 appointments). 31 of 34 patients had SMS sent on time; 3 preferred phone calls which reception logged smoothly. Four patients used the SMS reply to reschedule 24+ hours ahead, freeing slots for short-notice patients.',
    studyNotes:
      'DNA rate on Clinic List B dropped to 11.8% (4 of 34 missed, down from 19% baseline). Reception inbound calls decreased slightly as routine confirmations moved to SMS. Two neurodivergent patients noted the plain-English text reduced pre-appointment anxiety.',
    actDecision: 'adopt',
    actNotes:
      'Adopt across all four weekly hub clinics next month. Fold the 48-hour SMS check and adjustment script into the Reception SOP and Daily Quality Control Matrix, and audit sustained adherence after 8 weeks.',
  },
};

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: 'sc-1',
    number: 'Scenario 01',
    setting: 'Community Mental Health Triage',
    topic: 'Choosing Quality Control vs Quality Improvement',
    prompt:
      'Two duty clinicians call in sick on Monday morning while referral volume is normal. By 11:00, twelve referrals are waiting unscreened—well above the team’s usual pace. What is the most appropriate QMS response?',
    options: [
      {
        id: 'a',
        label: 'Start a formal PDSA Quality Improvement project to redesign the triage form',
        isCorrect: false,
        feedback:
          'Redesigning the triage form addresses a structural flaw, not a one-day staffing shortage. Launching a QI project here wastes clinical energy and leaves today’s urgent referrals unmanaged.',
      },
      {
        id: 'b',
        label: 'Trigger the daily Quality Control escalation rule to reallocate clinician cover for 90 minutes and review at 14:30',
        isCorrect: true,
        feedback:
          'Correct. Short-term sickness is an acute operational variation. A pre-agreed Quality Control response protects safety on shift without over-engineering the fix.',
      },
      {
        id: 'c',
        label: 'Send an all-staff email reminding everyone to triage referrals faster this week',
        isCorrect: false,
        feedback:
          'Reminder emails rarely solve capacity shortfalls and add frustration when staff are already stretched. Clear duty reallocation and time-bound review are far more reliable.',
      },
    ],
    takeaway:
      'Use Quality Control for acute, shift-level variation; reserve Quality Improvement for persistent system issues.',
  },
  {
    id: 'sc-2',
    number: 'Scenario 02',
    setting: 'Outpatient Clinic',
    topic: 'Spotting a missing Balancing Measure',
    prompt:
      'A clinic team tests a new rapid telephone triage script to cut average waiting time for urgent slots (Outcome) and tracks what percentage of calls use the script (Process). What crucial measure is missing from their PDSA plan?',
    options: [
      {
        id: 'a',
        label: 'A Balancing Measure—such as nurse overtime, call abandonment rate, or delays to routine bookings',
        isCorrect: true,
        feedback:
          'Correct. Without a Balancing Measure, the team could shorten urgent waits simply by overloading clinicians or creating hidden delays for routine patients.',
      },
      {
        id: 'b',
        label: 'Ten additional KPIs covering overall divisional budget and estate utilisation',
        isCorrect: false,
        feedback:
          'Adding unrelated macro-metrics dilutes focus. Local PDSA tests work best with one sharp Outcome, one Process, and one Balancing measure.',
      },
      {
        id: 'c',
        label: 'Nothing is missing—Outcome and Process measures are always sufficient for a small test',
        isCorrect: false,
        feedback:
          'Even small tests can unintentionally shift pressure onto reception, neighbouring wards, or staff wellbeing. A balancing measure guards against fixing one part of the system at the expense of another.',
      },
    ],
    takeaway:
      'Every PDSA test needs a Balancing Measure so improvements do not quietly create workload or safety problems elsewhere.',
  },
  {
    id: 'sc-3',
    number: 'Scenario 03',
    setting: 'Inpatient Ward',
    topic: 'Agreed vs Implemented vs Verified vs Sustained',
    prompt:
      'Following a patient safety learning review, a ward agreed a revised night-to-day handover checklist six weeks ago and minuted the decision. During governance prep, the ward manager wants to know if the change is truly embedded. What gives genuine Quality Assurance?',
    options: [
      {
        id: 'a',
        label: 'Attaching the meeting minutes and signed staff read-receipts as proof the action is complete',
        isCorrect: false,
        feedback:
          'Minutes and read-receipts only prove an action was agreed and communicated—not that it is happening consistently on busy night shifts.',
      },
      {
        id: 'b',
        label: 'Reviewing a focused 20-handover sample across day and night shifts plus a brief peer check, then repeating next quarter',
        isCorrect: true,
        feedback:
          'Correct. Sampling real handovers verifies actual practice, reveals practical friction without blame, and repeating it confirms the gain is sustained over time.',
      },
      {
        id: 'c',
        label: 'Rewriting the entire ward operational policy to include stricter wording',
        isCorrect: false,
        feedback:
          'Rewriting policy before checking what happens on shift treats a potential implementation gap as a paperwork gap.',
      },
    ],
    takeaway:
      'Honest Quality Assurance distinguishes between an action being agreed, implemented, verified in real practice, and sustained.',
  },
  {
    id: 'sc-4',
    number: 'Scenario 04',
    setting: 'Community Physical Health Team',
    topic: 'Why sequence matters: Stabilise before improving',
    prompt:
      'A community nursing team wants to run a PDSA trial of a new digital caseload scheduling tool. However, nurses currently record visit completions in three different ways and morning allocation huddles only happen when a senior nurse is on duty. What should the team do first?',
    options: [
      {
        id: 'a',
        label: 'Launch the digital trial immediately so the software forces everyone onto one way of working',
        isCorrect: false,
        feedback:
          'Introducing a digital tool onto an erratic daily routine usually magnifies workarounds and makes it impossible to tell whether the tool actually helped.',
      },
      {
        id: 'b',
        label: 'Stabilise basic Quality Control first: agree one completion workflow and a consistent daily 5-minute allocation huddle',
        isCorrect: true,
        feedback:
          'Correct. Stabilising daily control gives a reliable baseline. Once routine allocation holds steady, the team can test the digital tool cleanly and measure its genuine impact.',
      },
      {
        id: 'c',
        label: 'Run a full Trust-wide audit of all community teams before changing anything locally',
        isCorrect: false,
        feedback:
          'Waiting for a Trust-wide audit delays simple, immediate local control steps the team already owns.',
      },
    ],
    takeaway:
      'Stabilise daily Quality Control before launching Quality Improvement—testing a new intervention on top of an unstable process rarely lasts.',
  },
  {
    id: 'sc-5',
    number: 'Scenario 05',
    setting: 'Learning Disabilities & Neurodiversity',
    topic: 'Quality Planning before opening a new pathway',
    prompt:
      'A borough service has funding to launch a new post-diagnostic peer support and navigation clinic in eight weeks. Staff are keen to start seeing referrals quickly. What is the highest-value QMS step right now?',
    options: [
      {
        id: 'a',
        label: 'Co-produce a one-page Local Service Quality Plan with service users defining standards, roles, reasonable adjustments, and 3 to 5 measures',
        isCorrect: true,
        feedback:
          'Correct. Focused upfront Quality Planning takes hours rather than months, aligns clinical and admin roles, and embeds accessibility before the first referral lands.',
      },
      {
        id: 'b',
        label: 'Open immediately and wait six months to see what complaints or bottlenecks emerge',
        isCorrect: false,
        feedback:
          'Improvising under live demand creates avoidable frustration for service users and traps staff in reactive firefighting.',
      },
      {
        id: 'c',
        label: 'Build a 40-indicator spreadsheet tracking every possible administrative activity',
        isCorrect: false,
        feedback:
          'Over-measuring burns admin capacity and hides the vital signals. Three to five honest measures reviewed regularly tell you far more.',
      },
    ],
    takeaway:
      'Good Quality Planning is concise and co-produced—one practical page before launch saves months of rework.',
  },
];

export const GETTING_STARTED_STEPS = [
  {
    number: '01',
    title: 'Pick one high-friction process',
    description:
      'Choose a single pathway—such as referral triage, clinic booking, discharge handover, or medicines reconciliation—rather than trying to redesign the entire service at once.',
  },
  {
    number: '02',
    title: 'Stabilise daily Quality Control',
    description:
      'Agree as a multidisciplinary team what normal looks like, and build a crisp two-minute check into your existing huddle or handover with a clear escalation trigger.',
  },
  {
    number: '03',
    title: 'Track three honest measures',
    description:
      'Resist measuring everything. Three to five well-chosen indicators reviewed weekly or monthly tell you far more than a complex spreadsheet nobody has time to read.',
  },
  {
    number: '04',
    title: 'Test small, then lock in gains',
    description:
      'Where problems persist despite steady daily management, run a short one- to two-week PDSA test, verify the benefit with service users, and fold what works back into routine control.',
  },
];

export const CNWL_SUPPORT_DIRECTORY: SupportContact[] = [
  {
    id: 'divisional-governance',
    teamName: 'Divisional Governance Leads',
    focus: 'Quality Assurance, clinical standards & risk alignment',
    whenToContact:
      'When aligning your local Quality Plan with CQC standards, designing focused 20-record sample audits, or closing incident learning loops cleanly.',
    firstQuestionToAsk:
      '“Can you review our one-page Local Service Quality Plan and suggest a lightweight monthly assurance check?”',
  },
  {
    id: 'qi-coaches',
    teamName: 'Local Quality Improvement Coaches',
    focus: 'PDSA design, root cause analysis & measurement',
    whenToContact:
      'When daily control is steady but a chronic issue persists and you want practical help scoping a short PDSA cycle with clear outcome and balancing measures.',
    firstQuestionToAsk:
      '“We have stabilised daily checks, but our DNA rate is still high—can you help us structure a two-week PDSA test?”',
  },
  {
    id: 'ace-programme',
    teamName: 'Achieving Clinical Excellence (ACE)',
    focus: 'Linking local QMS habits to Trust-wide clinical excellence',
    whenToContact:
      'When connecting local ward, clinic, or community team development priorities to CNWL’s wider Achieving Clinical Excellence framework and peer learning networks.',
    firstQuestionToAsk:
      '“Which neighbouring CNWL teams have tackled a similar pathway challenge under ACE that we could learn from?”',
  },
  {
    id: 'patient-carer-involvement',
    teamName: 'Patient and Carer Involvement Team',
    focus: 'Co-production, Experts by Experience & accessibility',
    whenToContact:
      'When designing a new clinic, reviewing appointment letters, checking reasonable adjustments, or testing whether improvements actually feel better to service users.',
    firstQuestionToAsk:
      '“Can you help connect us with service users or carers to sense-check our booking standards and letters?”',
  },
  {
    id: 'informatics-bi',
    teamName: 'Trust Informatics & BI Dashboards',
    focus: 'Live operational data & trend visibility',
    whenToContact:
      'When you want to pull your 3 to 5 core measures directly from existing Trust dashboards (e.g. referrals, DNA trends, EHR flags) instead of maintaining manual spreadsheets.',
    firstQuestionToAsk:
      '“Which existing BI view already tracks our referral turnaround and Reasonable Adjustment Flag completion?”',
  },
];
