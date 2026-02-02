import React from 'react';

interface PresetCardProps {
    id: string;
    name: string;
    description: string;
    isActive: boolean;
    onClick: () => void;
    previewColor: string;
    isDark?: boolean;
}

const PresetCard: React.FC<PresetCardProps> = ({
    name,
    description,
    isActive,
    onClick,
    previewColor,
    isDark = false,
}) => {
    return (
        <button
            onClick={onClick}
            className={`
        w-full p-4 rounded-xl text-left transition-all duration-300
        ${isActive
                    ? 'bg-white/20 border-2 border-white shadow-lg scale-105'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-102'
                }
      `}
        >
            <div className="flex items-center gap-4">
                {/* Preview Circle */}
                <div
                    className={`
            w-12 h-12 rounded-lg flex items-center justify-center
            ${isDark ? 'bg-gray-900' : 'bg-white'}
            shadow-md
          `}
                >
                    <div
                        className="w-8 h-8 rounded"
                        style={{
                            background: previewColor,
                        }}
                    />
                </div>

                {/* Text */}
                <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg mb-1">
                        {name}
                    </h3>
                    <p className="text-white/70 text-sm">
                        {description}
                    </p>
                </div>
            </div>
        </button>
    );
};

export default PresetCard;
