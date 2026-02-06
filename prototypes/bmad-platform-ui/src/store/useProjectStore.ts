import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Project {
  id: string;
  name: string;
  version: string;
  status: 'draft' | 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
  description?: string;
}

interface Requirement {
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

interface PRDSection {
  id: string;
  title: string;
  content: string;
  order: number;
}

interface PRD {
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

interface Negotiation {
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

interface NegotiationMessage {
  id: string;
  negotiationId: string;
  sender: string;
  senderRole: 'PM' | 'Dev' | 'Designer' | 'AI';
  content: string;
  timestamp: string;
  type: 'text' | 'proposal' | 'decision' | 'ai-analysis';
}

interface TimelineEvent {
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

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  type?: 'text' | 'stream' | 'complete';
}

interface WorkflowState {
  currentPhase: 'requirement' | 'prd-generation' | 'review' | 'negotiation' | 'development' | 'testing';
  phaseProgress: number;
  isProcessing: boolean;
  agentThinking?: string;
}

interface ProjectStore {
  currentProject: Project | null;
  projects: Project[];
  
  currentRequirement: Requirement | null;
  requirements: Requirement[];
  
  currentPRD: PRD | null;
  prds: PRD[];
  
  negotiations: Negotiation[];
  activeNegotiation: Negotiation | null;
  negotiationMessages: NegotiationMessage[];
  
  timelineEvents: TimelineEvent[];
  
  chatMessages: ChatMessage[];
  
  workflow: WorkflowState;
  
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  
  setCurrentRequirement: (requirement: Requirement | null) => void;
  addRequirement: (requirement: Requirement) => void;
  updateRequirement: (id: string, updates: Partial<Requirement>) => void;
  
  setCurrentPRD: (prd: PRD | null) => void;
  addPRD: (prd: PRD) => void;
  updatePRD: (id: string, updates: Partial<PRD>) => void;
  updatePRDSection: (prdId: string, sectionId: string, content: string) => void;
  
  setActiveNegotiation: (negotiation: Negotiation | null) => void;
  addNegotiation: (negotiation: Negotiation) => void;
  updateNegotiation: (id: string, updates: Partial<Negotiation>) => void;
  addNegotiationMessage: (message: NegotiationMessage) => void;
  
  addTimelineEvent: (event: TimelineEvent) => void;
  clearTimeline: () => void;
  
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;
  
  updateWorkflow: (updates: Partial<WorkflowState>) => void;
  resetWorkflow: () => void;
}

const initialWorkflowState: WorkflowState = {
  currentPhase: 'requirement',
  phaseProgress: 0,
  isProcessing: false,
  agentThinking: undefined,
};

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      currentProject: null,
      projects: [
        {
          id: '1',
          name: 'Ecommerce App v2.0',
          version: '2.0',
          status: 'active',
          createdAt: '2026-02-01T00:00:00Z',
          updatedAt: '2026-02-06T00:00:00Z',
          description: '电商应用购物车优化项目',
        },
        {
          id: '2',
          name: 'Admin Dashboard v1.5',
          version: '1.5',
          status: 'completed',
          createdAt: '2026-01-15T00:00:00Z',
          updatedAt: '2026-01-20T00:00:00Z',
          description: '后台管理系统',
        },
      ],
      
      currentRequirement: null,
      requirements: [],
      
      currentPRD: null,
      prds: [],
      
      negotiations: [],
      activeNegotiation: null,
      negotiationMessages: [],
      
      timelineEvents: [
        {
          id: '1',
          projectId: '1',
          timestamp: '2026-02-06T14:30:00Z',
          type: 'normal',
          title: '需求已提交',
          description: '产品经理提交了"购物车优化"需求。',
          metadata: {
            background: '用户反馈购物车性能和交互体验需要改进',
            changes: '新增实时库存同步需求',
            impact: '影响前端和后端架构',
          },
        },
        {
          id: '2',
          projectId: '1',
          timestamp: '2026-02-06T15:45:00Z',
          type: 'normal',
          title: 'PRD 已生成',
          description: 'AI 基于需求生成了 PRD v1.0。',
        },
        {
          id: '3',
          projectId: '1',
          timestamp: '2026-02-06T16:20:00Z',
          type: 'warning',
          title: '技术评审警告',
          description: '开发团队将"实时同步"标记为高风险。',
        },
        {
          id: '4',
          projectId: '1',
          timestamp: '2026-02-06T17:10:00Z',
          type: 'warning',
          title: '协商已启动',
          description: '为"实时同步"启动了协商会话。',
        },
        {
          id: '5',
          projectId: '1',
          timestamp: '2026-02-06T18:05:00Z',
          type: 'optimization',
          title: '决策已做出',
          description: '达成一致采用"事件驱动同步"（成本+20%）。',
        },
      ],
      
      chatMessages: [],
      
      workflow: initialWorkflowState,
      
      setCurrentProject: (project) => set({ currentProject: project }),
      
      addProject: (project) => set((state) => ({ 
        projects: [...state.projects, project] 
      })),
      
      updateProject: (id, updates) => set((state) => ({
        projects: state.projects.map(p => 
          p.id === id ? { ...p, ...updates } : p
        ),
        currentProject: state.currentProject?.id === id 
          ? { ...state.currentProject, ...updates } 
          : state.currentProject,
      })),
      
      setCurrentRequirement: (requirement) => set({ currentRequirement: requirement }),
      
      addRequirement: (requirement) => set((state) => ({ 
        requirements: [...state.requirements, requirement] 
      })),
      
      updateRequirement: (id, updates) => set((state) => ({
        requirements: state.requirements.map(r => 
          r.id === id ? { ...r, ...updates } : r
        ),
        currentRequirement: state.currentRequirement?.id === id 
          ? { ...state.currentRequirement, ...updates } 
          : state.currentRequirement,
      })),
      
      setCurrentPRD: (prd) => set({ currentPRD: prd }),
      
      addPRD: (prd) => set((state) => ({ 
        prds: [...state.prds, prd] 
      })),
      
      updatePRD: (id, updates) => set((state) => ({
        prds: state.prds.map(p => 
          p.id === id ? { ...p, ...updates } : p
        ),
        currentPRD: state.currentPRD?.id === id 
          ? { ...state.currentPRD, ...updates } 
          : state.currentPRD,
      })),
      
      updatePRDSection: (prdId, sectionId, content) => set((state) => ({
        prds: state.prds.map(prd => 
          prd.id === prdId 
            ? {
                ...prd,
                sections: prd.sections.map(section =>
                  section.id === sectionId 
                    ? { ...section, content }
                    : section
                ),
                updatedAt: new Date().toISOString(),
              }
            : prd
        ),
        currentPRD: state.currentPRD?.id === prdId
          ? {
              ...state.currentPRD,
              sections: state.currentPRD.sections.map(section =>
                section.id === sectionId 
                  ? { ...section, content }
                  : section
              ),
              updatedAt: new Date().toISOString(),
            }
          : state.currentPRD,
      })),
      
      setActiveNegotiation: (negotiation) => set({ 
        activeNegotiation: negotiation,
        negotiationMessages: negotiation ? [] : [],
      }),
      
      addNegotiation: (negotiation) => set((state) => ({ 
        negotiations: [...state.negotiations, negotiation] 
      })),
      
      updateNegotiation: (id, updates) => set((state) => ({
        negotiations: state.negotiations.map(n => 
          n.id === id ? { ...n, ...updates } : n
        ),
        activeNegotiation: state.activeNegotiation?.id === id 
          ? { ...state.activeNegotiation, ...updates } 
          : state.activeNegotiation,
      })),
      
      addNegotiationMessage: (message) => set((state) => ({
        negotiationMessages: [...state.negotiationMessages, message],
      })),
      
      addTimelineEvent: (event) => set((state) => ({
        timelineEvents: [...state.timelineEvents, event].sort(
          (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        ),
      })),
      
      clearTimeline: () => set({ timelineEvents: [] }),
      
      addChatMessage: (message) => set((state) => ({
        chatMessages: [...state.chatMessages, message],
      })),
      
      clearChat: () => set({ chatMessages: [] }),
      
      updateWorkflow: (updates) => set((state) => ({
        workflow: { ...state.workflow, ...updates },
      })),
      
      resetWorkflow: () => set({ workflow: initialWorkflowState }),
    }),
    {
      name: 'bmad-project-storage',
      partialize: (state) => ({
        currentProject: state.currentProject,
        projects: state.projects,
        currentPRD: state.currentPRD,
        prds: state.prds,
      }),
    }
  )
);
