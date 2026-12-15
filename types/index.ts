export type View = "lab" | "terminal" | "network" | "projects" | "challenge" | "hire";

export type AgentStep = {
  label: string;
  tool?: string;
  detail?: string;
};

export type AgentResult = {
  steps: AgentStep[];
  answer: string;
  projectId?: string;
  action?: { type: "navigate"; target: View; projectId?: string };
};

export type RoleFitScore = {
  dimension: string;
  score: number; // 0-5
  label: "Strong" | "Good" | "Fair" | "Limited";
};

export type RoleFitResult = {
  role: string;
  overall: "Strong Match" | "Good Match" | "Partial Match";
  scores: RoleFitScore[];
  evidence: string[];
};

export interface PipelineStep {
  label: string;
  sublabel?: string;
}

export interface EditorialProject {
  id: string;
  name: string;
  featured?: boolean;
  badge?: string;
  subtitle?: string;
  highlightBadge?: string;
  metric?: string;
  metricsStrip?: string[];
  calloutStrip?: string;
  problem?: string;
  solution?: string;
  impact?: string;
  pipelineSteps?: PipelineStep[];
  live?: string;
  github?: string;
  tags: string[];
  description: string;
  details: string[];
  architecture?: { step: string; desc: string }[];
  tech?: Record<string, unknown>;
}
