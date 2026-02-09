export interface Stage {
  id: number;
  title: string;
  description: string;
  status: "completed" | "in-progress" | "upcoming";
  startDate: string;
  endDate: string;
  deliverables: string[];
  progress: number;
}

export interface Update {
  id: number;
  date: string;
  title: string;
  description: string;
  type: "milestone" | "update" | "decision" | "risk";
  author: string;
}

export interface Document {
  id: number;
  title: string;
  description: string;
  category: "planning" | "technical" | "report" | "governance";
  lastUpdated: string;
  version: string;
}

export interface TeamMember {
  name: string;
  role: string;
  department: string;
}

export const PROJECT_INFO = {
  name: "OSA Optimization Initiative",
  code: "OSA-OPT-2026",
  sponsor: "Office of Strategic Advancement",
  objective:
    "Streamline and optimize OSA operational workflows through process re-engineering, technology integration, and performance benchmarking to achieve measurable efficiency gains across all divisions.",
  startDate: "January 2026",
  targetCompletion: "December 2026",
  budget: "$2.4M",
  overallProgress: 32,
};

export const stages: Stage[] = [
  {
    id: 1,
    title: "Discovery & Assessment",
    description:
      "Comprehensive audit of current OSA processes, identification of bottlenecks, stakeholder interviews, and baseline performance metrics collection.",
    status: "completed",
    startDate: "Jan 2026",
    endDate: "Feb 2026",
    deliverables: [
      "Current-state process maps",
      "Stakeholder interview summaries",
      "Baseline metrics report",
      "Gap analysis document",
    ],
    progress: 100,
  },
  {
    id: 2,
    title: "Strategy & Planning",
    description:
      "Development of optimization strategy, prioritization framework, resource allocation plan, and detailed implementation roadmap.",
    status: "in-progress",
    startDate: "Feb 2026",
    endDate: "Apr 2026",
    deliverables: [
      "Optimization strategy document",
      "Prioritization matrix",
      "Resource allocation plan",
      "Implementation roadmap",
    ],
    progress: 55,
  },
  {
    id: 3,
    title: "Pilot Implementation",
    description:
      "Controlled rollout of optimization initiatives in selected divisions, monitoring of KPIs, and iterative refinements based on feedback.",
    status: "upcoming",
    startDate: "Apr 2026",
    endDate: "Jul 2026",
    deliverables: [
      "Pilot deployment plan",
      "KPI tracking dashboard",
      "Interim progress reports",
      "Feedback synthesis report",
    ],
    progress: 0,
  },
  {
    id: 4,
    title: "Full-Scale Rollout",
    description:
      "Organization-wide deployment of validated optimizations, change management execution, and training programs for all affected teams.",
    status: "upcoming",
    startDate: "Jul 2026",
    endDate: "Oct 2026",
    deliverables: [
      "Deployment schedule",
      "Training materials & sessions",
      "Change management communications",
      "Rollout status reports",
    ],
    progress: 0,
  },
  {
    id: 5,
    title: "Evaluation & Sustainment",
    description:
      "Post-implementation performance evaluation, lessons learned documentation, and establishment of continuous improvement mechanisms.",
    status: "upcoming",
    startDate: "Oct 2026",
    endDate: "Dec 2026",
    deliverables: [
      "Final performance report",
      "ROI analysis",
      "Lessons learned document",
      "Sustainment plan",
    ],
    progress: 0,
  },
];

export const updates: Update[] = [
  {
    id: 1,
    date: "Feb 7, 2026",
    title: "Strategy draft under executive review",
    description:
      "The first draft of the optimization strategy document has been submitted for executive review. Feedback expected by Feb 14.",
    type: "milestone",
    author: "Project Lead",
  },
  {
    id: 2,
    date: "Feb 4, 2026",
    title: "Resource allocation model finalized",
    description:
      "The cross-functional resource allocation model has been approved by the steering committee. Implementation teams are now being assembled.",
    type: "decision",
    author: "Steering Committee",
  },
  {
    id: 3,
    date: "Jan 30, 2026",
    title: "Baseline metrics report delivered",
    description:
      "All baseline performance metrics have been collected and validated. Report distributed to stakeholders for review.",
    type: "milestone",
    author: "Analytics Team",
  },
  {
    id: 4,
    date: "Jan 24, 2026",
    title: "Vendor integration timeline risk identified",
    description:
      "Potential 2-week delay in third-party system integration due to vendor resource constraints. Mitigation plan in development.",
    type: "risk",
    author: "Technical Lead",
  },
  {
    id: 5,
    date: "Jan 17, 2026",
    title: "Stakeholder interviews completed",
    description:
      "All 24 stakeholder interviews across 6 divisions have been completed. Key themes and recommendations compiled.",
    type: "update",
    author: "Project Lead",
  },
  {
    id: 6,
    date: "Jan 10, 2026",
    title: "Discovery phase kickoff",
    description:
      "Official kickoff of the OSA Optimization Initiative. Project charter approved and governance structure established.",
    type: "milestone",
    author: "Executive Sponsor",
  },
];

export const documents: Document[] = [
  {
    id: 1,
    title: "Project Charter",
    description:
      "Defines scope, objectives, governance, and success criteria for the OSA Optimization Initiative.",
    category: "governance",
    lastUpdated: "Jan 10, 2026",
    version: "1.0",
  },
  {
    id: 2,
    title: "Current-State Assessment Report",
    description:
      "Comprehensive analysis of existing OSA processes, including process maps, performance baselines, and identified gaps.",
    category: "report",
    lastUpdated: "Jan 30, 2026",
    version: "1.0",
  },
  {
    id: 3,
    title: "Optimization Strategy (Draft)",
    description:
      "Proposed optimization strategies, prioritization framework, and expected outcomes across all divisions.",
    category: "planning",
    lastUpdated: "Feb 7, 2026",
    version: "0.9",
  },
  {
    id: 4,
    title: "Stakeholder Interview Synthesis",
    description:
      "Consolidated findings from 24 stakeholder interviews with key themes, pain points, and recommendations.",
    category: "report",
    lastUpdated: "Jan 22, 2026",
    version: "1.0",
  },
  {
    id: 5,
    title: "Technical Architecture Proposal",
    description:
      "Proposed technology stack and integration architecture for supporting optimized workflows.",
    category: "technical",
    lastUpdated: "Feb 3, 2026",
    version: "0.8",
  },
  {
    id: 6,
    title: "Risk Register",
    description:
      "Comprehensive risk identification, assessment, and mitigation planning for the initiative.",
    category: "governance",
    lastUpdated: "Feb 5, 2026",
    version: "1.2",
  },
  {
    id: 7,
    title: "Resource Allocation Plan",
    description:
      "Cross-functional resource requirements, team assignments, and capacity planning.",
    category: "planning",
    lastUpdated: "Feb 4, 2026",
    version: "1.0",
  },
];

export const team: TeamMember[] = [
  { name: "S. Apostolopoulos", role: "Project Lead", department: "OSA" },
  {
    name: "Vice Director",
    role: "Executive Sponsor",
    department: "Leadership",
  },
  { name: "Director", role: "Steering Oversight", department: "Leadership" },
];

export const keyMetrics = [
  { label: "Overall Progress", value: "32%", detail: "on track" },
  { label: "Active Stage", value: "2 of 5", detail: "Strategy & Planning" },
  { label: "Deliverables Completed", value: "4", detail: "of 20 total" },
  { label: "Open Risks", value: "1", detail: "mitigation in progress" },
];
