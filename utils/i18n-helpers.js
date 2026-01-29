// Utility function to extract actual values from Vue i18n message objects
export function extractI18nValue(obj) {
  if (obj === null || obj === undefined) return obj;
  
  // Handle primitives first
  if (typeof obj === 'string' || typeof obj === 'number' || typeof obj === 'boolean') {
    return obj;
  }
  
  // Handle Vue i18n compiled message objects
  if (obj && typeof obj === 'object') {
    // Check for the compiled message format: {"t":2,"i":[{"t":3}],"s":"actual string"}
    if (obj.hasOwnProperty('s') && typeof obj.s === 'string') {
      return obj.s;
    }
    
    // Check for other Vue i18n formats
    if (obj.hasOwnProperty('b') && typeof obj.b === 'string') {
      return obj.b;
    }
    
    // Handle nested body property
    if (obj.hasOwnProperty('body')) {
      return extractI18nValue(obj.body);
    }
    
    // Handle static property
    if (obj.hasOwnProperty('static')) {
      return extractI18nValue(obj.static);
    }
    
    // Handle items array (for complex messages)
    if (obj.hasOwnProperty('items') && Array.isArray(obj.items)) {
      return obj.items.map(extractI18nValue).filter(Boolean).join('');
    }
    
    // Handle regular arrays
    if (Array.isArray(obj)) {
      return obj.map(extractI18nValue);
    }
    
    // Handle regular objects by processing all properties
    if (obj.constructor === Object) {
      const result = {};
      for (const [key, value] of Object.entries(obj)) {
        // Skip Vue i18n internal properties
        if (!['t', 'i', 'k'].includes(key)) {
          result[key] = extractI18nValue(value);
        }
      }
      return result;
    }
  }
  
  return obj;
}

// Function to safely get translated messages array
export function getTranslatedArray(tm, path) {
  try {
    const rawData = tm(path);
    
    if (!Array.isArray(rawData)) {
      return [];
    }
    
    return rawData.map(item => extractI18nValue(item));
  } catch (error) {
    console.error(`Error processing translation path ${path}:`, error);
    return [];
  }
}
