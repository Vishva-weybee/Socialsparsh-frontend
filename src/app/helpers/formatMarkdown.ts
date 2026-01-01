/**
 * Formats text with markdown-style formatting:
 * - *text* becomes bold
 * - _text_ becomes italic  
 * - ~text~ becomes strikethrough
 * 
 * @param text - The text to format
 * @returns HTML string with formatting applied
 */
export const formatMarkdown = (text: string): string => {
  if (!text) return text;
  
  let formatted = text;
  
  // Replace *text* with <strong>text</strong> (bold)
  // Use non-greedy matching and handle multiple asterisks
  formatted = formatted.replace(/\*([^*]+)\*/g, '<strong>$1</strong>');
  
  // Replace _text_ with <em>text</em> (italic)
  formatted = formatted.replace(/_([^_]+)_/g, '<em>$1</em>');
  
  // Replace ~text~ with <del>text</del> (strikethrough)
  formatted = formatted.replace(/~([^~]+)~/g, '<del>$1</del>');
  
  return formatted;
};

