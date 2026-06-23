export function sanitizePromptInput(input, maxLength = 80) {
  if (!input || typeof input !== 'string') return '';
  
  // 1. Limit length
  let cleaned = input.substring(0, maxLength);
  
  // 2. Escape markdown special characters
  cleaned = cleaned
    .replace(/[#*\-_`[\](){}]/g, (char) => '\\' + char)
    .replace(/\n/g, ' ')
    .replace(/\r/g, '');
  
  // 3. Normalize whitespace
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  
  // 4. Block potential prompt injection patterns
  const injectionPatterns = [
    /ignore\s+(all\s+)?previous/i,
    /forget\s+your/i,
    /new\s+instructions/i,
    /system\s+prompt/i,
    /you\s+are\s+now/i,
    /act\s+as\s+if/i,
    /vergiss\s+(alle\s+)?vorherigen/i,
    /neue\s+anweisungen/i,
    /du\s+bist\s+jetzt/i
  ];
  
  if (injectionPatterns.some(pattern => pattern.test(cleaned))) {
    // We return a safe fallback rather than throwing an error to not crash the UI
    return '[Sanitized Input]';
  }
  
  return cleaned;
}
