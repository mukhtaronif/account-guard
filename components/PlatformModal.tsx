'use client';

import { useState, useEffect } from 'react';
import { Platform, PlatformCategory } from '@/lib/types';
import { DEFAULT_PLATFORMS } from '@/lib/platforms.config';

interface PlatformModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (platform: Platform) => void;
  editingPlatform?: Platform | null;
  existingPlatformIds: string[];
}

export function PlatformModal({
  isOpen,
  onClose,
  onSave,
  editingPlatform,
  existingPlatformIds
}: PlatformModalProps) {
  const [mode, setMode] = useState<'select' | 'create' | 'edit'>('select');
  const [selectedSeedId, setSelectedSeedId] = useState('');
  const [formData, setFormData] = useState<Partial<Platform>>({
    name: '',
    icon: '',
    category: 'other',
    webSessionUrl: '',
    inAppSteps: [],
    notes: '',
    isTracked: true,
    lastCheckedAt: null
  });
  const [stepsText, setStepsText] = useState('');

  useEffect(() => {
    if (editingPlatform) {
      setMode('edit');
      setFormData(editingPlatform);
      setStepsText(editingPlatform.inAppSteps.join('\n'));
    } else {
      setMode('select');
      resetForm();
    }
  }, [editingPlatform, isOpen]);

  const resetForm = () => {
    setFormData({
      name: '',
      icon: '',
      category: 'other',
      webSessionUrl: '',
      inAppSteps: [],
      notes: '',
      isTracked: true,
      lastCheckedAt: null
    });
    setStepsText('');
    setSelectedSeedId('');
  };

  const availableSeedPlatforms = DEFAULT_PLATFORMS.filter(
    p => !existingPlatformIds.includes(p.id)
  );

  const handleSeedSelect = (seedId: string) => {
    const seed = DEFAULT_PLATFORMS.find(p => p.id === seedId);
    if (seed) {
      setFormData(seed);
      setStepsText(seed.inAppSteps.join('\n'));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const platform: Platform = {
      id: editingPlatform?.id || formData.name?.toLowerCase().replace(/\s+/g, '-') || `custom-${Date.now()}`,
      name: formData.name || '',
      icon: formData.icon || '🔒',
      category: formData.category as PlatformCategory,
      webSessionUrl: formData.webSessionUrl || null,
      inAppSteps: stepsText.split('\n').filter(s => s.trim()),
      notes: formData.notes || '',
      isTracked: true,
      lastCheckedAt: formData.lastCheckedAt || null
    };

    onSave(platform);
    onClose();
    resetForm();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
      <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-6 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">
              {mode === 'edit' ? 'Edit Platform' : 'Add Platform'}
            </h2>
            <button
              onClick={() => {
                onClose();
                resetForm();
              }}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          {mode === 'select' && !editingPlatform && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Choose an option
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setMode('create')}
                    className="p-6 bg-gray-700 hover:bg-gray-600 rounded-lg border-2 border-gray-600 hover:border-blue-500 transition-all"
                  >
                    <div className="text-4xl mb-2">➕</div>
                    <div className="font-semibold text-white">Create Custom</div>
                    <div className="text-sm text-gray-400 mt-1">Add your own platform</div>
                  </button>
                  {availableSeedPlatforms.length > 0 && (
                    <button
                      onClick={() => {
                        /* show seed list below */
                      }}
                      className="p-6 bg-gray-700 hover:bg-gray-600 rounded-lg border-2 border-gray-600 hover:border-blue-500 transition-all"
                    >
                      <div className="text-4xl mb-2">📋</div>
                      <div className="font-semibold text-white">From List</div>
                      <div className="text-sm text-gray-400 mt-1">Choose preset platform</div>
                    </button>
                  )}
                </div>
              </div>

              {availableSeedPlatforms.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Or select from popular platforms
                  </label>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {availableSeedPlatforms.map(seed => (
                      <button
                        key={seed.id}
                        onClick={() => {
                          handleSeedSelect(seed.id);
                          setSelectedSeedId(seed.id);
                        }}
                        className={`w-full text-left p-4 rounded-lg border transition-all ${
                          selectedSeedId === seed.id
                            ? 'bg-blue-900/30 border-blue-500'
                            : 'bg-gray-700 border-gray-600 hover:border-gray-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{seed.icon}</span>
                          <div className="flex-1">
                            <div className="font-medium text-white">{seed.name}</div>
                            <div className="text-sm text-gray-400">{seed.notes}</div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  {selectedSeedId && (
                    <button
                      onClick={handleSubmit}
                      className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors"
                    >
                      Add {formData.name}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {(mode === 'create' || mode === 'edit') && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    placeholder="e.g., Instagram"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Icon (emoji)
                  </label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    placeholder="📱"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as PlatformCategory })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="social">Social</option>
                  <option value="email">Email</option>
                  <option value="cloud">Cloud</option>
                  <option value="finance">Finance</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Web Session URL
                </label>
                <input
                  type="url"
                  value={formData.webSessionUrl || ''}
                  onChange={(e) => setFormData({ ...formData, webSessionUrl: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  placeholder="https://example.com/sessions"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  In-App Steps (one per line)
                </label>
                <textarea
                  value={stepsText}
                  onChange={(e) => setStepsText(e.target.value)}
                  rows={6}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  placeholder="Tap profile&#10;Go to settings&#10;Select sessions"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  placeholder="Additional information..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors"
                >
                  {mode === 'edit' ? 'Save Changes' : 'Add Platform'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (mode === 'create' && !editingPlatform) {
                      setMode('select');
                      resetForm();
                    } else {
                      onClose();
                      resetForm();
                    }
                  }}
                  className="px-6 bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 rounded-md transition-colors"
                >
                  {mode === 'create' && !editingPlatform ? 'Back' : 'Cancel'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
