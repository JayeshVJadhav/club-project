// Simple toast replacement until react-toastify is properly configured
export const toast = {
  success: (message) => {
    console.log('✅ Success:', message);
    alert(message);
  },
  error: (message) => {
    console.error('❌ Error:', message);
    alert(message);
  },
  info: (message) => {
    console.log('ℹ️ Info:', message);
    alert(message);
  },
  warning: (message) => {
    console.warn('⚠️ Warning:', message);
    alert(message);
  }
};

