import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, FileText, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useProjectStore } from '../store/useProjectStore';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  type?: 'text' | 'stream' | 'complete';
}

export function RequirementInput() {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [streamContent, setStreamContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { 
    chatMessages, 
    addChatMessage, 
    currentProject,
    workflow,
    updateWorkflow 
  } = useProjectStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, streamContent]);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };

    addChatMessage(userMessage);
    setInput('');
    setIsProcessing(true);
    setStreamContent('');
    
    updateWorkflow({ 
      isProcessing: true, 
      agentThinking: t('requirement.analyzingRequirement') 
    });

    try {
      await simulateAIResponse(userMessage.content);
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsProcessing(false);
      setStreamContent('');
      updateWorkflow({ 
        isProcessing: false, 
        agentThinking: undefined 
      });
    }
  };

  const simulateAIResponse = async (userInput: string) => {
    const mockResponses = [
      `我理解您的需求。让我帮您分析一下这个需求的要点：

## 核心功能点

1. **用户体验优化**：提升购物车操作的流畅度
2. **性能提升**：优化页面加载和响应速度
3. **功能增强**：添加实时库存显示

## 建议的下一步

我可以帮您：
- 生成详细的 PRD 文档
- 创建技术规格说明
- 设计用户流程图

您希望我先做哪一个？`,
      
      `收到您的反馈。让我更新一下需求文档：

## 更新内容

### 1. 添加深色模式支持
- 跟随系统主题
- 提供手动切换选项

### 2. 优化移动端体验
- 响应式布局调整
- 触摸手势支持

## 下一步

我可以继续：
- 详细的功能规格说明
- UI 设计建议
- 技术实现方案

请告诉我您的想法！`,
      
      `好的，我正在为您生成 PRD 文档...${''.repeat(100)}

## 产品需求文档 (PRD)

### 1. 产品概述

**项目名称**：电商购物车优化
**版本**：v2.0
**状态**：草稿

### 2. 用户需求

#### 2.1 核心需求
- 实时库存显示
- 优化的结算流程
- 个性化推荐

#### 2.2 非功能需求
- 页面加载时间 < 2秒
- 支持 10,000+ 并发用户

### 3. 功能规格

（详细内容正在生成中...）`,
    ];

    const response = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    let accumulatedContent = '';
    
    for (let i = 0; i < response.length; i += 2) {
      accumulatedContent += response.slice(i, i + 2);
      setStreamContent(accumulatedContent);
      await new Promise(resolve => setTimeout(resolve, 20));
    }

    const aiMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: accumulatedContent,
      timestamp: new Date().toISOString(),
      type: 'complete',
    };

    addChatMessage(aiMessage);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    useProjectStore.getState().clearChat();
    updateWorkflow({ 
      currentPhase: 'requirement',
      phaseProgress: 0 
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Sparkles className="text-white" size={20} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">{t('requirement.title')}</h2>
              <p className="text-xs text-gray-600">{t('requirement.subtitle')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {chatMessages.length > 0 && (
              <button
                onClick={clearChat}
                className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                {t('common.clear')}
              </button>
            )}
            {workflow.agentThinking && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs">
                <Loader2 size={12} className="animate-spin" />
                {workflow.agentThinking}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
        {chatMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 rounded-full mb-4">
              <Bot size={48} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {t('requirement.welcome')}
            </h3>
            <p className="text-sm text-gray-600 max-w-md mb-6">
              {t('requirement.welcomeDesc')}
            </p>
            <div className="grid grid-cols-2 gap-3 max-w-lg">
              <SuggestionCard
                icon={<FileText size={16} />}
                title={t('requirement.suggestions.prd')}
                description={t('requirement.suggestions.prdDesc')}
                onClick={() => setInput(t('requirement.suggestions.prdPrompt'))}
              />
              <SuggestionCard
                icon={<Sparkles size={16} />}
                title={t('requirement.suggestions.features')}
                description={t('requirement.suggestions.featuresDesc')}
                onClick={() => setInput(t('requirement.suggestions.featuresPrompt'))}
              />
            </div>
          </div>
        )}

        {chatMessages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.role === 'user' 
                ? 'bg-purple-100 text-purple-600' 
                : 'bg-blue-100 text-blue-600'
            }`}>
              {message.role === 'user' ? (
                <User size={16} />
              ) : (
                <Bot size={16} />
              )}
            </div>
            <div className={`max-w-[80%] ${message.role === 'user' ? 'text-right' : ''}`}>
              <div
                className={`p-4 rounded-2xl text-sm ${
                  message.role === 'user'
                    ? 'bg-purple-600 text-white rounded-tr-none'
                    : 'bg-white border border-gray-200 rounded-tl-none shadow-sm'
                }`}
              >
                {message.role === 'assistant' ? (
                  <div className="prose prose-sm max-w-none text-gray-800">
                    {message.content.split('\n').map((line, i) => {
                      if (line.startsWith('## ')) {
                        return <h3 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(3)}</h3>;
                      }
                      if (line.startsWith('### ')) {
                        return <h4 key={i} className="font-semibold mt-3 mb-1">{line.slice(4)}</h4>;
                      }
                      if (line.startsWith('- ')) {
                        return <li key={i} className="ml-4">{line.slice(2)}</li>;
                      }
                      if (line.startsWith('**') && line.endsWith('**')) {
                        return <strong key={i}>{line.slice(2, -2)}</strong>;
                      }
                      if (line.trim() === '') {
                        return <br key={i} />;
                      }
                      return <p key={i} className="mb-2">{line}</p>;
                    })}
                  </div>
                ) : (
                  <div>{message.content}</div>
                )}
              </div>
              <span className="text-[10px] text-gray-400 mt-1 inline-block">
                {new Date(message.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}

        {streamContent && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Bot size={16} className="text-blue-600" />
            </div>
            <div className="max-w-[80%]">
              <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none shadow-sm p-4 text-sm">
                <div className="prose prose-sm max-w-none text-gray-800">
                  {streamContent.split('\n').map((line, i) => {
                    if (line.startsWith('## ')) {
                      return <h3 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(3)}</h3>;
                    }
                    if (line.startsWith('### ')) {
                      return <h4 key={i} className="font-semibold mt-3 mb-1">{line.slice(4)}</h4>;
                    }
                    if (line.startsWith('- ')) {
                      return <li key={i} className="ml-4">{line.slice(2)}</li>;
                    }
                    if (line.trim() === '') {
                      return <br key={i} />;
                    }
                    return <p key={i} className="mb-2">{line}</p>;
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={t('requirement.inputPlaceholder')}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={2}
            disabled={isProcessing}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isProcessing}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {isProcessing ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Send size={18} />
            )}
            {t('requirement.send')}
          </button>
        </div>
      </div>
    </div>
  );
}

function SuggestionCard({ 
  icon, 
  title, 
  description, 
  onClick 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="p-4 bg-white border border-gray-200 rounded-xl text-left hover:border-blue-300 hover:shadow-md transition-all group"
    >
      <div className="flex items-center gap-2 mb-2 text-blue-600 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="font-semibold text-gray-900 text-sm mb-1">{title}</div>
      <div className="text-xs text-gray-600">{description}</div>
    </button>
  );
}
