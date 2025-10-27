const reportWebVitals = async (onPerfEntry) => {
  console.log('onPerfEntry:', onPerfEntry);
  if (onPerfEntry && onPerfEntry instanceof Function) {
    try {
      const { getCLS, getFID, getFCP, getLCP, getTTFB } = await import('web-vitals');
      console.log('web-vitals functions:', { getCLS, getFID, getFCP, getLCP, getTTFB });
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    } catch (error) {
      console.error('Error loading web-vitals:', error);
    }
  }
};

export default reportWebVitals;