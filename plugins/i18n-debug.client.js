export default defineNuxtPlugin(() => {
  // Add a global debug function for i18n in development
  if (process.dev) {
    const { $i18n } = useNuxtApp();
    
    // Add a global method to debug translation objects
    window.debugI18n = (path) => {
      try {
        const result = $i18n.tm(path);
        console.log('Translation debug for path:', path);
        console.log('Raw result:', result);
        console.log('Type:', typeof result);
        if (Array.isArray(result)) {
          console.log('Array items:', result.map((item, index) => ({ index, type: typeof item, value: item })));
        }
      } catch (error) {
        console.error('Debug error:', error);
      }
    };
  }
});
