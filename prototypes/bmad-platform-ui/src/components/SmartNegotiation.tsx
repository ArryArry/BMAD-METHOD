import React from 'react';
import { AlertCircle, MessageSquare, Check, X, Zap, ArrowRight, Bot } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function SmartNegotiation() {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-3 gap-6 h-full">
      {/* Negotiation List */}
      <div className="col-span-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <MessageSquare size={18} className="text-blue-600" />
            {t('negotiation.activeNegotiations')}
            <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">2</span>
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg cursor-pointer">
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-blue-900 text-sm">{t('negotiation.topics.realtimeSync')}</span>
              <span className="text-xs text-blue-600 font-medium">{t('common.active')}</span>
            </div>
            <p className="text-xs text-blue-700 line-clamp-2">{t('negotiation.topicDesc.realtimeSync')}</p>
          </div>
          <div className="p-3 hover:bg-gray-50 border border-transparent hover:border-gray-200 rounded-lg cursor-pointer transition-colors">
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-gray-700 text-sm">{t('negotiation.topics.darkMode')}</span>
              <span className="text-xs text-gray-500">{t('common.pending')}</span>
            </div>
            <p className="text-xs text-gray-500 line-clamp-2">{t('negotiation.topicDesc.darkMode')}</p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-gray-900">{t('negotiation.negotiationTitle')}</h3>
            <p className="text-xs text-gray-500">{t('negotiation.startedBy')}</p>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md border border-red-200 flex items-center gap-1">
              <X size={14} /> {t('negotiation.reject')}
            </button>
            <button className="px-3 py-1.5 text-xs font-medium text-green-600 bg-green-50 hover:bg-green-100 rounded-md border border-green-200 flex items-center gap-1">
              <Check size={14} /> {t('negotiation.acceptProposal')}
            </button>
          </div>
        </div>

        <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4">
          {/* PM Message */}
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">PM</div>
            <div className="max-w-[80%]">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-200 shadow-sm text-sm text-gray-800">
                {t('negotiation.messages.pm')}
              </div>
              <span className="text-[10px] text-gray-400 ml-1">14:30</span>
            </div>
          </div>

          {/* Dev Message */}
          <div className="flex gap-3 flex-row-reverse">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">Dev</div>
            <div className="max-w-[80%]">
              <div className="bg-blue-600 p-3 rounded-2xl rounded-tr-none shadow-sm text-sm text-white">
                {t('negotiation.messages.dev')}
              </div>
              <span className="text-[10px] text-gray-400 mr-1 text-right block">14:32</span>
            </div>
          </div>

          {/* AI Analysis */}
          <div className="flex gap-3 justify-center my-4">
            <div className="max-w-[90%] bg-indigo-50 border border-indigo-100 rounded-xl p-4 shadow-sm relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <Bot size={12} /> {t('negotiation.aiAnalysis')}
              </div>
              <div className="text-sm text-indigo-900 mb-3 mt-1">
                {t('negotiation.messages.aiIntro')}
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white p-3 rounded-lg border border-indigo-100 hover:border-indigo-300 cursor-pointer transition-colors">
                  <div className="flex items-center gap-1 mb-2 font-bold text-xs text-indigo-800">
                    <Zap size={12} className="text-yellow-500" /> Option A
                  </div>
                  <div className="text-xs font-semibold mb-1">{t('negotiation.options.realtime')}</div>
                  <ul className="text-[10px] text-gray-600 space-y-1 mb-2">
                    <li className="text-red-500">• {t('negotiation.costAnalysis.plus300')}</li>
                    <li className="text-green-500">• {t('negotiation.userExp.perfect')}</li>
                  </ul>
                  <div className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded inline-block">{t('common.highRisk')}</div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-indigo-100 hover:border-indigo-300 cursor-pointer transition-colors">
                  <div className="flex items-center gap-1 mb-2 font-bold text-xs text-indigo-800">
                    <Zap size={12} className="text-gray-400" /> Option B
                  </div>
                  <div className="text-xs font-semibold mb-1">{t('negotiation.options.delay5min')}</div>
                  <ul className="text-[10px] text-gray-600 space-y-1 mb-2">
                    <li className="text-green-500">• {t('negotiation.costAnalysis.plus0')}</li>
                    <li className="text-red-500">• {t('negotiation.risk.overselling')}</li>
                  </ul>
                  <div className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded inline-block">{t('common.safe')}</div>
                </div>

                <div className="bg-white p-3 rounded-lg border-2 border-indigo-500 shadow-md cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-indigo-500 text-white text-[8px] px-1.5 py-0.5 rounded-bl">{t('negotiation.recommended')}</div>
                  <div className="flex items-center gap-1 mb-2 font-bold text-xs text-indigo-800">
                    <Zap size={12} className="text-yellow-500" /> Option C
                  </div>
                  <div className="text-xs font-semibold mb-1">{t('negotiation.options.eventDriven')}</div>
                  <ul className="text-[10px] text-gray-600 space-y-1 mb-2">
                    <li className="text-yellow-600">• {t('negotiation.costAnalysis.plus20')}</li>
                    <li className="text-green-500">• {t('negotiation.userExp.good')}</li>
                  </ul>
                  <div className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded inline-block">{t('common.balanced')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder={t('negotiation.inputPlaceholder')}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
              {t('negotiation.send')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
