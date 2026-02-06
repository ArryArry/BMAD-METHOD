export interface Project {
  id: string;
  name: string;
  version: string;
  status: 'draft' | 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
  description?: string;
}

export interface Requirement {
  id: string;
  projectId: string;
  title: string;
  content: string;
  status: 'pending' | 'analyzing' | 'analyzed' | 'rejected' | 'accepted';
  createdAt: string;
  updatedAt: string;
  conflicts?: string[];
  tags?: string[];
}

export interface PRDSection {
  id: string;
  title: string;
  content: string;
  order: number;
}

export interface PRD {
  id: string;
  projectId: string;
  requirementId: string;
  version: string;
  sections: PRDSection[];
  status: 'draft' | 'review' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
  generatedBy?: string;
}

export interface PRDVersion {
  id: string;
  prdId: string;
  version: string;
  content: string;
  changeLog: string;
  createdAt: string;
  createdBy: string;
}

export interface Negotiation {
  id: string;
  projectId: string;
  requirementId: string;
  topic: string;
  description: string;
  status: 'pending' | 'active' | 'resolved' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
  initiator: string;
  participants: string[];
}

export interface NegotiationMessage {
  id: string;
  negotiationId: string;
  sender: string;
  senderRole: 'PM' | 'Dev' | 'Designer' | 'AI';
  content: string;
  timestamp: string;
  type: 'text' | 'proposal' | 'decision' | 'ai-analysis';
}

export interface NegotiationOption {
  id: string;
  negotiationId: string;
  title: string;
  description: string;
  costImpact: string;
  userImpact: string;
  riskLevel: 'low' | 'medium' | 'high';
  isRecommended: boolean;
}

export interface TimelineEvent {
  id: string;
  projectId: string;
  timestamp: string;
  type: 'normal' | 'warning' | 'success' | 'optimization' | 'error';
  icon?: string;
  title: string;
  description: string;
  priority?: 'low' | 'medium' | 'high';
  metadata?: {
    background?: string;
    changes?: string;
    impact?: string;
    relatedFiles?: string[];
  };
}

export interface Snapshot {
  id: string;
  projectId: string;
  eventId: string;
  timestamp: string;
  prdContent?: string;
  codeState?: Record<string, any>;
  chatHistory?: NegotiationMessage[];
}

export interface ImageAnalysis {
  id: string;
  projectId: string;
  imageUrl: string;
  componentsDetected: number;
  layoutType: string;
  warnings: string[];
  status: 'analyzing' | 'ready' | 'error';
  createdAt: string;
}

export interface CodeGeneration {
  id: string;
  projectId: string;
  analysisId: string;
  progress: number;
  currentComponent: string;
  estimatedTime: string;
  generatedComponents: string[];
  status: 'pending' | 'generating' | 'completed' | 'error';
}

export interface VisualSimilarity {
  overallScore: number;
  metrics: {
    layout: number;
    colors: number;
    fonts: number;
    spacing: number;
    interactions: number;
  };
  suggestions: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  type?: 'text' | 'stream' | 'complete';
}

export interface WorkflowState {
  currentPhase: 'requirement' | 'prd-generation' | 'review' | 'negotiation' | 'development' | 'testing';
  phaseProgress: number;
  isProcessing: boolean;
  agentThinking?: string;
}
