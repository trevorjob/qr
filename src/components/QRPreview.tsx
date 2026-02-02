import React from 'react';

interface QRPreviewProps {
    containerRef: React.RefObject<HTMLDivElement>;
    hasData: boolean;
}

const QRPreview: React.FC<QRPreviewProps> = ({ containerRef, hasData }) => {
    return (
        <div className="glass rounded-2xl p-8 h-full flex flex-col items-center justify-center">
            <h2 className="text-2xl font-bold text-white mb-6">QR Code Preview</h2>

            {/* QR Code Container */}
            <div className="bg-white rounded-xl p-6 shadow-2xl">
                {hasData ? (
                    <div ref={containerRef} className="flex items-center justify-center" />
                ) : (
                    <div className="w-[300px] h-[300px] flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg">
                        <div className="text-center">
                            <svg
                                className="w-16 h-16 mx-auto mb-3 text-gray-300"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                                />
                            </svg>
                            <p className="text-sm font-medium">Enter a URL to generate</p>
                        </div>
                    </div>
                )}
            </div>

            <p className="text-white/60 text-sm mt-4 text-center max-w-md">
                Scan the QR code with your phone camera to verify it works correctly
            </p>
        </div>
    );
};

export default QRPreview;
