export type DotType = 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
export type CornerSquareType = 'dot' | 'square' | 'extra-rounded';
export type CornerDotType = 'dot' | 'square';
export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export interface GradientOptions {
    type: 'linear' | 'radial';
    rotation?: number;
    colorStops: Array<{ offset: number; color: string }>;
}

export interface DotsOptions {
    color?: string;
    gradient?: GradientOptions;
    type?: DotType;
}

export interface CornersSquareOptions {
    color?: string;
    gradient?: GradientOptions;
    type?: CornerSquareType;
}

export interface CornersDotOptions {
    color?: string;
    gradient?: GradientOptions;
    type?: CornerDotType;
}

export interface BackgroundOptions {
    color?: string;
    gradient?: GradientOptions;
}

export interface ImageOptions {
    hideBackgroundDots?: boolean;
    imageSize?: number;
    crossOrigin?: string;
    margin?: number;
}

export interface QROptions {
    errorCorrectionLevel?: ErrorCorrectionLevel;
    mode?: 'Numeric' | 'Alphanumeric' | 'Byte' | 'Kanji';
    typeNumber?: number;
}

export interface QRCodeOptions {
    width: number;
    height: number;
    data: string;
    image?: string;
    margin?: number;
    qrOptions?: QROptions;
    imageOptions?: ImageOptions;
    dotsOptions?: DotsOptions;
    cornersSquareOptions?: CornersSquareOptions;
    cornersDotOptions?: CornersDotOptions;
    backgroundOptions?: BackgroundOptions;
}

export interface QRPreset {
    id: string;
    name: string;
    description: string;
    options: QRCodeOptions;
}
