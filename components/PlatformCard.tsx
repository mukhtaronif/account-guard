'use client';

import { useState } from 'react';
import { Platform, STALE_THRESHOLD_DAYS } from '@/lib/types';

interface PlatformCardProps {
  platform: Platform;
  onMarkChecked: (id: string) => void;
  onEdit: (platform: Platform) => void;
  onRemove: (id: string) => void;
}

export function PlatformCard({ platform, onMarkChecked, onEdit, onRemove }: PlatformCardProps) {
  const [showSteps, setShowSteps] = useState(false);

  const isStale = platform.lastCheckedAt
    ? (Date.now() - new Date(platform.lastCheckedAt).getTime()) / (1000 * 60 * 60 * 24) > STALE_THRESHOLD_DAYS
    : true;

  const handleOpenUrl = () => {
    if (platform.webSessionUrl) {
      window.open(platform.webSessionUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const categoryColors = {
    social: 'bg-blue-900/50 text-blue-300',
    email: 'bg-purple-900/50 text-purple-300',
    cloud: 'bg-cyan-900/50 text-cyan-300',
    finance: 'bg-green-900/50 text-green-300',
    other: 'bg-gray-700/50 text-gray-300'
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{platform.icon}</span>
          <div>
            <h3 className="text-xl font-semibold text-white">{platform.name}</h3>
            <span className={`inline-block px-2 py-1 text-xs rounded mt-1 ${categoryColors[platform.category]}`}>
              {platform.category}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(platform)}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Edit platform"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onRemove(platform.id)}
            className="text-gray-400 hover:text-red-400 transition-colors"
            aria-label="Remove platform"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {platform.notes && (
        <p className="text-sm text-gray-400 mb-4">{platform.notes}</p>
      )}

      {isStale && (
        <div className="bg-amber-900/30 border border-amber-700 rounded-md p-3 mb-4">
          <p className="text-sm text-amber-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Not checked in {STALE_THRESHOLD_DAYS}+ days
          </p>
        </div>
      )}

      <div className="space-y-3">
        {platform.webSessionUrl && (
          <button
            onClick={handleOpenUrl}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Open sign-out page
          </button>
        )}

        {platform.inAppSteps.length > 0 && (
          <div>
            <button
              onClick={() => setShowSteps(!showSteps)}
              className="w-full text-left text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center justify-between"
            >
              <span>In-app steps</span>
              <svg
                className={`w-4 h-4 transition-transform ${showSteps ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {showSteps && (
              <ol className="mt-2 space-y-2 text-sm text-gray-400 list-decimal list-inside">
                {platform.inAppSteps.map((step, idx) => (
                  <li key={idx} className="pl-2">{step}</li>
                ))}
              </ol>
            )}
          </div>
        )}

        <button
          onClick={() => onMarkChecked(platform.id)}
          className="w-full bg-gray-700 hover:bg-gray-600 text-gray-200 font-medium py-2 px-4 rounded-md transition-colors"
        >
          Mark as checked
        </button>

        {platform.lastCheckedAt && (
          <p className="text-xs text-gray-500 text-center">
            Last checked: {new Date(platform.lastCheckedAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}
