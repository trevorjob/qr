declare module 'qr-code-styling' {
    export interface Options {
        width?: number;
        height?: number;
        data?: string;
        image?: string;
        margin?: number;
        qrOptions?: {
            typeNumber?: number;
            mode?: 'Numeric' | 'Alphanumeric' | 'Byte' | 'Kanji';
            errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
        };
        imageOptions?: {
            hideBackgroundDots?: boolean;
            imageSize?: number;
            crossOrigin?: string;
            margin?: number;
        };
        dotsOptions?: {
            color?: string;
            gradient?: {
                type: 'linear' | 'radial';
                rotation?: number;
                colorStops: Array<{ offset: number; color: string }>;
            };
            type?: 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
        };
        cornersSquareOptions?: {
            color?: string;
            gradient?: {
                type: 'linear' | 'radial';
                rotation?: number;
                colorStops: Array<{ offset: number; color: string }>;
            };
            type?: 'dot' | 'square' | 'extra-rounded';
        };
        cornersDotOptions?: {
            color?: string;
            gradient?: {
                type: 'linear' | 'radial';
                rotation?: number;
                colorStops: Array<{ offset: number; color: string }>;
            };
            type?: 'dot' | 'square';
        };
        backgroundOptions?: {
            color?: string;
            gradient?: {
                type: 'linear' | 'radial';
                rotation?: number;
                colorStops: Array<{ offset: number; color: string }>;
            };
        };
    }

    export interface DownloadOptions {
        name?: string;
        extension?: 'svg' | 'png' | 'jpeg' | 'webp';
    }

    export default class QRCodeStyling {
        constructor(options?: Options);
        append(container: HTMLElement | null): void;
        update(options?: Options): void;
        download(downloadOptions?: DownloadOptions): Promise<void>;
        getRawData(extension?: string): Promise<Blob | null>;
    }
}
