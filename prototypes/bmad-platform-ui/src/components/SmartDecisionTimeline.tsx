import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, ArrowRight, GitCommit, FileText, Code, MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

export function SmartDecisionTimeline() {
  const { t } = useTranslation();

  const events = [
    { time: '14:30', type: 'normal', icon: <FileText size={14} />, key: 'requirementSubmitted' },
    { time: '15:45', type: 'normal', icon: <FileText size={14} />, key: 'prdGenerated' },
    { time: '16:20', type: 'warning', icon: <AlertTriangle size={14} />, key: 'techReviewWarning' },
    { time: '17:10', type: 'warning', icon: <MessageSquare size={14} />, key: 'negotiationStarted' },
    { time: '18:05', type: 'optimization', icon: <CheckCircle size={14} />, key: 'decisionMade' },
    { time: '19:30', type: 'normal', icon: <Code size={14} />, key: 'codeGenerated' },
    { time: '20:15', type: 'success', icon: <CheckCircle size={14} />, key: 'testsPassed' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
      <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
        <GitCommit className="text-blue-600" />
        {t('timeline.timeline')} - {t('timeline.projectName')}
      </h2>

      <div className="relative mb-8 overflow-x-auto">
        {/* Horizontal Line */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 min-w-[1000px]" />

        <div className="flex gap-4 pb-4 pt-0 px-2 min-w-[1000px]">
          {events.map((event, index) => (
            <div key={index} className="flex flex-col items-center w-[140px] relative z-10 group cursor-pointer shrink-0">
              {/* Dot */}
              <div className={cn(
                "w-8 h-8 rounded-full border-4 border-white shadow-sm flex items-center justify-center mb-3 transition-transform group-hover:scale-110",
                event.type === 'normal' && "bg-blue-500",
                event.type === 'warning' && "bg-orange-500",
                event.type === 'success' && "bg-green-500",
                event.type === 'optimization' && "bg-indigo-500",
              )}>
                <div className="text-white">
                  {event.icon}
                </div>
              </div>
              
              {/* Time */}
              <span className="text-xs font-medium text-gray-500 mb-1">{event.time}</span>
              
              {/* Title */}
              <span className="text-sm font-bold text-gray-900 text-center mb-2 leading-tight">{t(`timeline.events.${event.key}`)}</span>
              
              {/* Card (Tooltip-ish but static for demo) */}
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 w-full text-xs text-gray-600 mt-2 opacity-90 group-hover:opacity-100 transition-opacity group-hover:shadow-md group-hover:border-blue-200 group-hover:bg-blue-50">
                {t(`timeline.eventDesc.${event.key}`)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-6 flex-1 min-h-[300px]">
        <div className="border border-gray-200 rounded-lg p-4 flex flex-col">
          <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            {t('timeline.compare')} (16:20 vs 18:05)
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm flex-1">
            <div className="bg-red-50 p-4 rounded-lg border border-red-100">
              <div className="font-bold text-red-800 mb-2 border-b border-red-200 pb-2">{t('timeline.before')} (16:20)</div>
              <div className="mb-2 text-xs font-semibold text-red-600 uppercase">{t('timeline.event')}</div>
              <ul className="list-disc list-inside text-red-700 space-y-1 mb-4">
                <li>{t('timeline.syncTypeBefore')}</li>
                <li>{t('timeline.latencyBefore')}</li>
              </ul>
              <div className="mb-2 text-xs font-semibold text-red-600 uppercase">{t('timeline.riskAnalysis')}</div>
              <p className="text-red-700">{t('timeline.riskContent')}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <div className="font-bold text-green-800 mb-2 border-b border-green-200 pb-2">{t('timeline.after')} (18:05)</div>
              <div className="mb-2 text-xs font-semibold text-green-600 uppercase">{t('timeline.event')}</div>
              <ul className="list-disc list-inside text-green-700 space-y-1 mb-4">
                <li>{t('timeline.syncTypeAfter')}</li>
                <li>{t('timeline.latencyAfter')}</li>
              </ul>
              <div className="mb-2 text-xs font-semibold text-green-600 uppercase">{t('timeline.outcome')}</div>
              <p className="text-green-700">{t('timeline.outcomeContent')}</p>
            </div>
          </div>
        </div>

        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col items-center justify-center text-gray-400">
          <FileText size={48} className="mb-4 text-gray-300" />
          <span className="text-sm font-medium">{t('timeline.selectNode')}</span>
          <span className="text-xs mt-2">{t('timeline.viewSnapshot')}</span>
        </div>
      </div>
    </div>
  );
}
