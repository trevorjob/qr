import { QRPreset } from '../types/qr.types';

export const presets: QRPreset[] = [
    {
        id: 'classic-light',
        name: 'Classic Light',
        description: 'Clean white background with dark rounded dots',
        options: {
            width: 300,
            height: 300,
            data: 'https://example.com',
            margin: 10,
            qrOptions: {
                errorCorrectionLevel: 'H',
            },
            imageOptions: {
                hideBackgroundDots: true,
                imageSize: 0.4,
                margin: 8,
            },
            dotsOptions: {
                color: '#1a1a1a',
                type: 'rounded',
            },
            cornersSquareOptions: {
                color: '#1a1a1a',
                type: 'extra-rounded',
            },
            cornersDotOptions: {
                color: '#1a1a1a',
                type: 'dot',
            },
            backgroundOptions: {
                color: '#ffffff',
            },
        },
    },
    {
        id: 'dark-mode',
        name: 'Dark Mode',
        description: 'Sleek dark theme with white rounded elements',
        options: {
            width: 300,
            height: 300,
            data: 'https://example.com',
            margin: 10,
            qrOptions: {
                errorCorrectionLevel: 'H',
            },
            imageOptions: {
                hideBackgroundDots: true,
                imageSize: 0.4,
                margin: 8,
            },
            dotsOptions: {
                color: '#ffffff',
                type: 'rounded',
            },
            cornersSquareOptions: {
                color: '#ffffff',
                type: 'extra-rounded',
            },
            cornersDotOptions: {
                color: '#ffffff',
                type: 'dot',
            },
            backgroundOptions: {
                color: '#0a0a0a',
            },
        },
    },
    {
        id: 'gradient-brand',
        name: 'Gradient Brand',
        description: 'Stunning gradient with dot-style modules',
        options: {
            width: 300,
            height: 300,
            data: 'https://example.com',
            margin: 10,
            qrOptions: {
                errorCorrectionLevel: 'H',
            },
            imageOptions: {
                hideBackgroundDots: true,
                imageSize: 0.4,
                margin: 8,
            },
            dotsOptions: {
                gradient: {
                    type: 'linear',
                    rotation: 45,
                    colorStops: [
                        { offset: 0, color: '#8B5CF6' },
                        { offset: 1, color: '#EC4899' },
                    ],
                },
                type: 'dots',
            },
            cornersSquareOptions: {
                gradient: {
                    type: 'linear',
                    rotation: 45,
                    colorStops: [
                        { offset: 0, color: '#8B5CF6' },
                        { offset: 1, color: '#EC4899' },
                    ],
                },
                type: 'extra-rounded',
            },
            cornersDotOptions: {
                color: '#8B5CF6',
                type: 'dot',
            },
            backgroundOptions: {
                color: '#ffffff',
            },
        },
    },
];
