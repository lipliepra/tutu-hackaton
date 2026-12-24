import {
    TextPatterns,
    TextTags,
} from '../enums/common';

export const INLINE_TEXT_PROPS = {
    tagName: TextTags.Span,
    pattern: TextPatterns.Inherit,
} as const;

export const PARAGRAPH_TEXT_PROPS = {
    tagName: TextTags.Paragraph,
    pattern: TextPatterns.Inherit,
} as const;

export const HEADING_1_PROPS = {
    tagName: TextTags.Heading1,
    pattern: TextPatterns.Inherit,
} as const;

export const HEADING_2_PROPS = {
    tagName: TextTags.Heading2,
    pattern: TextPatterns.Inherit,
} as const;

export const HEADING_3_PROPS = {
    tagName: TextTags.Heading3,
    pattern: TextPatterns.Inherit,
} as const;

export const STRONG_TEXT_PROPS = {
    tagName: TextTags.Strong,
    pattern: TextPatterns.Inherit,
} as const;

export const BOLD_TEXT_PROPS = {
    tagName: TextTags.Bold,
    pattern: TextPatterns.Inherit,
} as const;
