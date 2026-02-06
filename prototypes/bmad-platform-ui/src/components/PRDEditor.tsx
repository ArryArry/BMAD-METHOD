import React, { useState, useEffect } from 'react';
import MDEditor from '@uiw/react-md-editor';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import { Eye, Edit, Save, Clock, History } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useProjectStore } from '../store/useProjectStore';

interface PRDSection {
  id: string;
  title: string;
  content: string;
  order: number;
}

export function PRDEditor() {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = useState<'split' | 'edit' | 'preview'>('split');
  const [markdown, setMarkdown] = useState<string>(getDefaultPRDContent());
  const [sections, setSections] = useState<PRDSection[]>([]);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const { currentPRD, updatePRDSection, updatePRD } = useProjectStore();

  useEffect(() => {
    if (currentPRD) {
      setSections(currentPRD.sections);
      const content = currentPRD.sections
        .map(s => `## ${s.title}\n\n${s.content}`)
        .join('\n\n');
      setMarkdown(content);
    }
  }, [currentPRD]);

  const handleSave = () => {
    if (currentPRD) {
      updatePRD(currentPRD.id, {
        updatedAt: new Date().toISOString(),
      });
      setLastSaved(new Date());
    }
  };

  const handleMarkdownChange = (value: string | undefined) => {
    if (value !== undefined) {
      setMarkdown(value);
      if (currentPRD) {
        const newSections = parseMarkdownToSections(value);
        setSections(newSections);
      }
    }
  };

  const parseMarkdownToSections = (md: string): PRDSection[] => {
    const lines = md.split('\n');
    const result: PRDSection[] = [];
    let currentSection: PRDSection | null = null;
    let order = 0;

    for (let line of lines) {
      const headerMatch = line.match(/^##\s+(.+)$/);
      if (headerMatch) {
        if (currentSection) {
          result.push(currentSection);
        }
        currentSection = {
          id: crypto.randomUUID(),
          title: headerMatch[1],
          content: '',
          order: order++,
        };
      } else if (currentSection) {
        currentSection.content += line + '\n';
      }
    }

    if (currentSection) {
      result.push(currentSection);
    }

    return result;
  };

  const exportPRD = (format: 'markdown' | 'pdf' | 'word') => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PRD-${currentPRD?.id || 'export'}.${format === 'markdown' ? 'md' : format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-lg">
            <Edit size={20} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">{t('prd.title')}</h2>
            <p className="text-xs text-gray-600">
              {currentPRD ? `${t('prd.version')} ${currentPRD.version}` : t('prd.createNew')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {lastSaved && (
            <div className="flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-xs">
              <Clock size={12} />
              {t('prd.lastSaved')}: {lastSaved.toLocaleTimeString()}
            </div>
          )}
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            title={t('prd.history')}
          >
            <History size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {showHistory && (
          <div className="w-64 border-r border-gray-200 bg-gray-50 p-4 overflow-y-auto">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <History size={16} />
              {t('prd.versionHistory')}
            </h3>
            <div className="space-y-2">
              {['v2.0', 'v1.9', 'v1.8', 'v1.7'].map((version) => (
                <button
                  key={version}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    version === 'v2.0'
                      ? 'bg-blue-100 border-2 border-blue-300 text-blue-900'
                      : 'bg-white border border-gray-200 hover:border-blue-200 text-gray-700'
                  }`}
                >
                  <div className="font-medium text-sm">{version}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {version === 'v2.0' ? '2 小时前' : '昨天'}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-3 border-b border-gray-200 bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ViewModeButton
                icon={<Edit size={16} />}
                label={t('prd.editMode')}
                active={viewMode === 'edit'}
                onClick={() => setViewMode('edit')}
              />
              <ViewModeButton
                icon={<Eye size={16} />}
                label={t('prd.previewMode')}
                active={viewMode === 'preview'}
                onClick={() => setViewMode('preview')}
              />
              <ViewModeButton
                icon={<><Edit size={16} className="mr-1" /><Eye size={16} /></>}
                label={t('prd.splitMode')}
                active={viewMode === 'split'}
                onClick={() => setViewMode('split')}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => exportPRD('markdown')}
                className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                {t('prd.exportMarkdown')}
              </button>
              <button
                onClick={() => exportPRD('pdf')}
                className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                {t('prd.exportPDF')}
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 flex items-center gap-1"
              >
                <Save size={14} />
                {t('prd.save')}
              </button>
            </div>
          </div>

          <div className={`flex-1 overflow-hidden ${viewMode === 'split' ? 'grid grid-cols-2' : ''}`}>
            {(viewMode === 'edit' || viewMode === 'split') && (
              <div className={`border-r border-gray-200 ${viewMode === 'split' ? 'overflow-auto' : 'flex-1'}`}>
                <MDEditor
                  value={markdown}
                  onChange={handleMarkdownChange}
                  preview={viewMode === 'edit' ? 'edit' : 'live'}
                  height="100%"
                  textareaProps={{
                    placeholder: t('prd.editorPlaceholder'),
                  }}
                />
              </div>
            )}

            {(viewMode === 'preview' || viewMode === 'split') && (
              <div className={`overflow-auto p-6 bg-gray-50 ${viewMode === 'split' ? 'border-r border-gray-200' : 'flex-1'}`}>
                <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8">
                  <ReactMarkdown
                    rehypePlugins={[rehypeHighlight, rehypeRaw]}
                    className="prose prose-sm max-w-none prose-blue"
                  >
                    {markdown}
                  </ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ViewModeButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
        active
          ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
          : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-200'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function getDefaultPRDContent(): string {
  return `# 产品需求文档 (PRD)

## 1. 产品概述

### 1.1 项目名称
电商购物车优化 v2.0

### 1.2 产品愿景
优化用户购物车体验，提升转化率和用户满意度

### 1.3 目标用户
- 在线购物用户（25-45岁）
- 移动端用户为主
- 对购物体验有高要求

## 2. 用户需求

### 2.1 核心需求

#### 2.1.1 实时库存显示
- 购物车中实时显示商品库存状态
- 库存不足时提示用户

#### 2.1.2 优化的结算流程
- 简化结算步骤，从5步减少到3步
- 支持一键结算

#### 2.1.3 个性化推荐
- 基于购物车商品推荐相关产品
- 显示推荐理由

### 2.2 非功能需求

#### 2.2.1 性能要求
- 页面加载时间 < 2秒
- 支持 10,000+ 并发用户
- API 响应时间 < 500ms

#### 2.2.2 兼容性要求
- 支持主流浏览器（Chrome, Safari, Firefox）
- 移动端响应式布局
- iOS 12+, Android 8+

## 3. 功能规格

### 3.1 购物车列表
- 显示商品图片、名称、价格、数量
- 支持增减数量
- 支持删除商品
- 显示商品总价

### 3.2 库存状态
- 实时同步库存信息
- 库存不足提示
- 支持库存预警

### 3.3 结算流程
- 一键结算
- 支持多种支付方式
- 订单确认页

## 4. 用户体验设计

### 4.1 交互设计
- 简洁直观的界面
- 流畅的动画效果
- 快捷操作支持

### 4.2 视觉设计
- 现代化设计风格
- 清晰的信息层级
- 品牌色彩一致

## 5. 成功指标

- 购物车转化率提升 30%
- 平均结算时间减少 40%
- 用户满意度 > 4.5/5
`;
}
