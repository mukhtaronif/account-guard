'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Platform, AppData } from '@/lib/types';
import { loadData, saveData } from '@/lib/storage';

export default function PanicMode() {
  const router = useRouter();
  const [data, setData] = useState<AppData>({ platforms: [], version: '1.0.0' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loaded = loadData();
    setData(loaded);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveData(data);
    }
  }, [data, isLoaded]);

  // Prevent hydration mismatch by not rendering until client-side data is loaded
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  const trackedPlatforms = data.platforms.filter(p => p.isTracked);

  if (trackedPlatforms.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-6">🔒</div>
          <h1 className="text-2xl font-bold text-white mb-3">No Platforms Tracked</h1>
          <p className="text-gray-400 mb-6">Add platforms to your dashboard first.</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentPlatform = trackedPlatforms[currentIndex];
  const progress = (completedIds.size / trackedPlatforms.length) * 100;
  const allCompleted = completedIds.size === trackedPlatforms.length;

  const handleMarkComplete = () => {
    // Update lastCheckedAt
    setData(prev => ({
      ...prev,
      platforms: prev.platforms.map(p =>
        p.id === currentPlatform.id ? { ...p, lastCheckedAt: new Date().toISOString() } : p
      )
    }));

    // Mark as completed in this session
    setCompletedIds(prev => new Set([...prev, currentPlatform.id]));

    // Move to next platform if not at the end
    if (currentIndex < trackedPlatforms.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleSkip = () => {
    if (currentIndex < trackedPlatforms.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleOpenUrl = () => {
    if (currentPlatform.webSessionUrl) {
      window.open(currentPlatform.webSessionUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleExit = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 border border-orange-700 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-4">
            <svg className="w-8 h-8 text-orange-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white mb-2">Device Lost or Stolen?</h1>
              <p className="text-orange-200 mb-3">
                Follow this checklist to sign out of your accounts on the lost device. Take your time and work through each platform carefully.
              </p>
              <div className="bg-orange-950/50 border border-orange-800 rounded-md p-3">
                <p className="text-sm text-orange-300">
                  <strong>Pro tip:</strong> Changing your password on any platform will automatically sign out all devices. Use this as a nuclear option if you can't access individual session management.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-300">
              Progress: {completedIds.size} of {trackedPlatforms.length} completed
            </span>
            <span className="text-sm text-gray-400">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-green-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Completion State */}
        {allCompleted ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-6">✅</div>
            <h2 className="text-3xl font-bold text-white mb-3">All Done!</h2>
            <p className="text-gray-400 mb-8">
              You've reviewed all {trackedPlatforms.length} platforms. Your accounts are more secure now.
            </p>
            <div className="space-y-3">
              <button
                onClick={handleExit}
                className="w-full sm:w-auto px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md transition-colors"
              >
                Return to Dashboard
              </button>
              <div className="text-sm text-gray-500">
                Don't forget to secure your new device and update your passwords if needed.
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Current Platform Card */}
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <span className="text-6xl">{currentPlatform.icon}</span>
                  <div>
                    <h2 className="text-3xl font-bold text-white">{currentPlatform.name}</h2>
                    <span className="text-sm text-gray-400">
                      Platform {currentIndex + 1} of {trackedPlatforms.length}
                    </span>
                  </div>
                </div>
                {completedIds.has(currentPlatform.id) && (
                  <div className="text-green-400">
                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>

              {currentPlatform.notes && (
                <p className="text-gray-300 mb-6 p-4 bg-gray-700/50 rounded-md">
                  {currentPlatform.notes}
                </p>
              )}

              {/* Open Sign-out Page Button */}
              {currentPlatform.webSessionUrl ? (
                <button
                  onClick={handleOpenUrl}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-md transition-colors flex items-center justify-center gap-3 mb-6 text-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Open {currentPlatform.name} Sign-Out Page
                </button>
              ) : (
                <div className="bg-amber-900/30 border border-amber-700 rounded-md p-4 mb-6">
                  <p className="text-amber-300 text-sm">
                    No web link available. Use the mobile app steps below.
                  </p>
                </div>
              )}

              {/* In-App Steps */}
              {currentPlatform.inAppSteps.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    In-App Instructions
                  </h3>
                  <ol className="space-y-3">
                    {currentPlatform.inAppSteps.map((step, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="flex-shrink-0 w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                          {idx + 1}
                        </span>
                        <span className="text-gray-300 pt-1">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-700">
                <button
                  onClick={handleMarkComplete}
                  disabled={completedIds.has(currentPlatform.id)}
                  className={`flex-1 py-3 px-6 rounded-md font-medium transition-colors ${
                    completedIds.has(currentPlatform.id)
                      ? 'bg-green-800 text-green-200 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  {completedIds.has(currentPlatform.id) ? '✓ Completed' : 'Mark as Complete'}
                </button>
                {!completedIds.has(currentPlatform.id) && currentIndex < trackedPlatforms.length - 1 && (
                  <button
                    onClick={handleSkip}
                    className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-md transition-colors"
                  >
                    Skip for Now
                  </button>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  currentIndex === 0
                    ? 'text-gray-600 cursor-not-allowed'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Previous
              </button>

              <button
                onClick={handleExit}
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Exit Panic Mode
              </button>

              <button
                onClick={handleSkip}
                disabled={currentIndex === trackedPlatforms.length - 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  currentIndex === trackedPlatforms.length - 1
                    ? 'text-gray-600 cursor-not-allowed'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                Next
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
