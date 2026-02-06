import { get, post, put, del } from './api';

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

interface GeneratePRDRequest {
  requirement: string;
  projectId: string;
  context?: string;
}

export const prdService = {
  async generate(data: GeneratePRDRequest): Promise<PRD> {
    return post<PRD>('/prd/generate', data);
  },

  async getById(id: string): Promise<PRD> {
    return get<PRD>(`/prd/${id}`);
  },

  async getByProject(projectId: string): Promise<PRD[]> {
    return get<PRD[]>(`/prd/project/${projectId}`);
  },

  async update(id: string, updates: Partial<PRD>): Promise<PRD> {
    return put<PRD>(`/prd/${id}`, updates);
  },

  async updateSection(prdId: string, sectionId: string, content: string): Promise<PRD> {
    return put<PRD>(`/prd/${prdId}/sections/${sectionId}`, { content });
  },

  async updateSections(prdId: string, sections: PRDSection[]): Promise<PRD> {
    return put<PRD>(`/prd/${prdId}/sections`, { sections });
  },

  async exportToPDF(prdId: string): Promise<Blob> {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/prd/${prdId}/export/pdf`, {
      method: 'GET',
    });
    return response.blob();
  },

  async exportToWord(prdId: string): Promise<Blob> {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/prd/${prdId}/export/word`, {
      method: 'GET',
    });
    return response.blob();
  },

  async exportToMarkdown(prdId: string): Promise<string> {
    return get<string>(`/prd/${prdId}/export/markdown`);
  },

  async delete(id: string): Promise<void> {
    return del<void>(`/prd/${id}`);
  },
};
