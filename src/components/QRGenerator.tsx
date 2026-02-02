import React, { useState, useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import ControlPanel from './ControlPanel';
import QRPreview from './QRPreview';
import { presets } from '../config/presets';
import { QRCodeOptions } from '../types/qr.types';

const QRGenerator: React.FC = () => {
    const [url, setUrl] = useState('https://example.com');
    const [selectedPresetId, setSelectedPresetId] = useState('classic-light');
    const [logoImage, setLogoImage] = useState<string | undefined>(undefined);

    const qrRef = useRef<QRCodeStyling | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Get current preset options
    const getCurrentOptions = (): QRCodeOptions => {
        const preset = presets.find((p) => p.id === selectedPresetId);
        if (!preset) return presets[0].options;

        return {
            ...preset.options,
            data: url,
            image: logoImage,
        };
    };

    // Initialize QR code instance once
    useEffect(() => {
        if (!qrRef.current) {
            qrRef.current = new QRCodeStyling(getCurrentOptions());

            if (containerRef.current) {
                containerRef.current.innerHTML = ''; // Clear any existing content
                qrRef.current.append(containerRef.current);
            }
        }
    }, []);

    // Update QR code when options change
    useEffect(() => {
        if (qrRef.current && url) {
            qrRef.current.update(getCurrentOptions());
        }
    }, [url, selectedPresetId, logoImage]);

    // Handle logo upload
    const handleLogoUpload = (file: File | null) => {
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setLogoImage(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setLogoImage(undefined);
        }
    };

    // Handle download
    const handleDownload = (format: 'svg' | 'png') => {
        if (qrRef.current && url) {
            qrRef.current.download({
                name: `qr-code-${Date.now()}`,
                extension: format,
            });
        }
    };

    return (
        <div className="min-h-screen p-6 md:p-8 lg:p-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                        QR Code Generator
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto">
                        Create beautiful, scannable QR codes with custom styles and logos
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Left Panel - Controls */}
                    <div className="order-2 lg:order-1">
                        <ControlPanel
                            url={url}
                            setUrl={setUrl}
                            selectedPreset={selectedPresetId}
                            onPresetChange={setSelectedPresetId}
                            presets={presets}
                            onLogoUpload={handleLogoUpload}
                            onDownload={handleDownload}
                            hasLogo={!!logoImage}
                        />
                    </div>

                    {/* Right Panel - Preview */}
                    <div className="order-1 lg:order-2">
                        <QRPreview
                            containerRef={containerRef}
                            hasData={!!url}
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center">
                    <p className="text-white/60 text-sm">
                        Built with React, TypeScript, and qr-code-styling
                    </p>
                </div>
            </div>
        </div>
    );
};

export default QRGenerator;
