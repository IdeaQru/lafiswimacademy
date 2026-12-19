export const environment = {
  production: true,
  
  // Auto-detect protocol from browser
  apiUrl: `${window.location.protocol}//${window.location.hostname}/api`,
  
  // Or use relative URL (automatic protocol detection)
  // apiUrl: '/api',
  
  frontendUrl: `${window.location.protocol}//${window.location.hostname}`,
  
  waApiKey: 'lafi_swimming_wa_2025_secret_key'
};
