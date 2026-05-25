import { AspectRatio } from './types';
export declare function extractFontFamilies(html: string): string[];
export declare function wrapSlideHtml(bodyHtml: string, aspectRatio: AspectRatio, options?: {
    googleFontsCss?: string;
}): string;
export declare function validateSlideHtml(html: string, aspectRatio: AspectRatio): {
    valid: boolean;
    errors: string[];
};
