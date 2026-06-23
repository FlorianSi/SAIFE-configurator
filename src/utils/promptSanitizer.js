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
  
  return cleaned;
}
