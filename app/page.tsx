'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Platform, AppData } from '@/lib/types';
import { loadData, saveData } from '@/lib/storage';
import { PlatformCard } from '@/components/PlatformCard';
import { PlatformModal } from '@/components/PlatformModal';
import { ExportImport } from '@/components/ExportImport';

export default function Dashboard() {
  const router = useRouter();
  const [data, setData] = useState<AppData>({ platforms: [], version: '1.0.0' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlatform, setEditingPlatform] = useState<Platform | null>(null);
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

  const handleAddPlatform = (platform: Platform) => {
    setData(prev => ({
      ...prev,
      platforms: [...prev.platforms, platform]
    }));
  };

  const handleEditPlatform = (platform: Platform) => {
    setData(prev => ({
      ...prev,
      platforms: prev.platforms.map(p => p.id === platform.id ? platform : p)
    }));
  };

  const handleRemovePlatform = (id: string) => {
    if (confirm('Are you sure you want to remove this platform?')) {
      setData(prev => ({
        ...prev,
        platforms: prev.platforms.filter(p => p.id !== id)
      }));
    }
  };

  const handleMarkChecked = (id: string) => {
    setData(prev => ({
      ...prev,
      platforms: prev.platforms.map(p =>
        p.id === id ? { ...p, lastCheckedAt: new Date().toISOString() } : p
      )
    }));
  };

  const handleSavePlatform = (platform: Platform) => {
    if (editingPlatform) {
      handleEditPlatform(platform);
    } else {
      handleAddPlatform(platform);
    }
    setEditingPlatform(null);
  };

  const handleImport = (importedData: AppData) => {
    setData(importedData);
  };

  const openEditModal = (platform: Platform) => {
    setEditingPlatform(platform);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPlatform(null);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                🔐 Account Security Dashboard
              </h1>
              <p className="text-gray-400">
                Manage and monitor your platform sessions in one place
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Platform
            </button>

            {trackedPlatforms.length > 0 && (
              <button
                onClick={() => router.push('/panic')}
                className="flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-md transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                I Lost a Device
              </button>
            )}

            <div className="ml-auto">
              <ExportImport data={data} onImport={handleImport} />
            </div>
          </div>
        </div>

        {/* Platform Grid */}
        {trackedPlatforms.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🔒</div>
            <h2 className="text-2xl font-semibold text-white mb-3">
              No platforms tracked yet
            </h2>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              Add your first platform to start managing your account security across different services.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Your First Platform
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trackedPlatforms.map(platform => (
              <PlatformCard
                key={platform.id}
                platform={platform}
                onMarkChecked={handleMarkChecked}
                onEdit={openEditModal}
                onRemove={handleRemovePlatform}
              />
            ))}
          </div>
        )}

        {/* Stats */}
        {trackedPlatforms.length > 0 && (
          <div className="mt-12 p-6 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-3xl font-bold text-blue-400">
                  {trackedPlatforms.length}
                </div>
                <div className="text-sm text-gray-400">Tracked Platforms</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">
                  {trackedPlatforms.filter(p => p.lastCheckedAt).length}
                </div>
                <div className="text-sm text-gray-400">Checked</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-amber-400">
                  {trackedPlatforms.filter(p => {
                    if (!p.lastCheckedAt) return true;
                    const daysSince = (Date.now() - new Date(p.lastCheckedAt).getTime()) / (1000 * 60 * 60 * 24);
                    return daysSince > 90;
                  }).length}
                </div>
                <div className="text-sm text-gray-400">Stale (90+ days)</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">
                  {trackedPlatforms.filter(p => p.webSessionUrl).length}
                </div>
                <div className="text-sm text-gray-400">With Web Links</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Platform Modal */}
      <PlatformModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSavePlatform}
        editingPlatform={editingPlatform}
        existingPlatformIds={data.platforms.map(p => p.id)}
      />
    </div>
  );
}
