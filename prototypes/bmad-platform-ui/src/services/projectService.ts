import { get, post, put, del } from './api';

interface Project {
  id: string;
  name: string;
  version: string;
  status: 'draft' | 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
  description?: string;
}

export const projectService = {
  async getAll(): Promise<Project[]> {
    return get<Project[]>('/projects');
  },

  async getById(id: string): Promise<Project> {
    return get<Project>(`/projects/${id}`);
  },

  async create(data: Partial<Project>): Promise<Project> {
    return post<Project>('/projects', data);
  },

  async update(id: string, data: Partial<Project>): Promise<Project> {
    return put<Project>(`/projects/${id}`, data);
  },

  async delete(id: string): Promise<void> {
    return del<void>(`/projects/${id}`);
  },
};
