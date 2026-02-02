import React from 'react';
import { Upload, Download } from 'lucide-react';
import PresetCard from './PresetCard';
import { QRPreset } from '../types/qr.types';

interface ControlPanelProps {
    url: string;
    setUrl: (url: string) => void;
    selectedPreset: string;
    onPresetChange: (presetId: string) => void;
    presets: QRPreset[];
    onLogoUpload: (file: File | null) => void;
    onDownload: (format: 'svg' | 'png') => void;
    hasLogo: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
    url,
    setUrl,
    selectedPreset,
    onPresetChange,
    presets,
    onLogoUpload,
    onDownload,
    hasLogo,
}) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onLogoUpload(file);
        }
    };

    const getPresetColor = (presetId: string): string => {
        switch (presetId) {
            case 'classic-light':
                return '#1a1a1a';
            case 'dark-mode':
                return '#ffffff';
            case 'gradient-brand':
                return 'linear-gradient(45deg, #8B5CF6, #EC4899)';
            default:
                return '#000000';
        }
    };

    return (
        <div className="glass rounded-2xl p-8 h-full flex flex-col">
            <h2 className="text-3xl font-bold text-white mb-8">
                QR Code Generator
            </h2>

            {/* URL Input */}
            <div className="mb-8">
                <label className="block text-white font-medium mb-3 text-sm uppercase tracking-wide">
                    Enter URL
                </label>
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                />
            </div>

            {/* Preset Selector */}
            <div className="mb-8">
                <label className="block text-white font-medium mb-3 text-sm uppercase tracking-wide">
                    Choose Style
                </label>
                <div className="space-y-3">
                    {presets.map((preset) => (
                        <PresetCard
                            key={preset.id}
                            id={preset.id}
                            name={preset.name}
                            description={preset.description}
                            isActive={selectedPreset === preset.id}
                            onClick={() => onPresetChange(preset.id)}
                            previewColor={getPresetColor(preset.id)}
                            isDark={preset.id === 'dark-mode'}
                        />
                    ))}
                </div>
            </div>

            {/* Logo Upload */}
            <div className="mb-8">
                <label className="block text-white font-medium mb-3 text-sm uppercase tracking-wide">
                    Custom Logo (Optional)
                </label>
                <div className="relative">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        id="logo-upload"
                    />
                    <label
                        htmlFor="logo-upload"
                        className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 cursor-pointer transition-all"
                    >
                        <Upload className="w-5 h-5" />
                        <span>{hasLogo ? 'Change Logo' : 'Upload Logo'}</span>
                    </label>
                </div>
                {hasLogo && (
                    <button
                        onClick={() => onLogoUpload(null)}
                        className="mt-2 text-sm text-white/60 hover:text-white transition-colors"
                    >
                        Remove logo
                    </button>
                )}
            </div>

            {/* Download Buttons */}
            <div className="mt-auto pt-6 border-t border-white/10">
                <label className="block text-white font-medium mb-3 text-sm uppercase tracking-wide">
                    Export
                </label>
                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={() => onDownload('svg')}
                        disabled={!url}
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-purple-600 font-semibold hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
                    >
                        <Download className="w-5 h-5" />
                        SVG
                    </button>
                    <button
                        onClick={() => onDownload('png')}
                        disabled={!url}
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
                    >
                        <Download className="w-5 h-5" />
                        PNG
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ControlPanel;
