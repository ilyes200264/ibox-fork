// Configuration d'environnement
const isDevelopment = __DEV__;

export const Config = {
  // API Configuration
  API_BASE_URL: isDevelopment 
    ? 'http://192.168.2.56:5000/api/v1'  // Votre IP locale
    : 'https://your-production-api.com/api/v1',
  
  // WebSocket Configuration  
  WEBSOCKET_URL: isDevelopment
    ? 'http://192.168.2.56:5000'  // Votre IP locale
    : 'https://your-production-api.com',
    
  // App Configuration
  APP_VERSION: '1.0.0',
  ENVIRONMENT: isDevelopment ? 'development' : 'production',
  
  // Feature Flags
  FEATURES: {
    WEBSOCKET_ENABLED: true,
    PUSH_NOTIFICATIONS: !isDevelopment,
    ANALYTICS: !isDevelopment,
    DEBUG_MODE: isDevelopment,
  },
  
  // Timeouts
  API_TIMEOUT: 10000,
  WEBSOCKET_TIMEOUT: 5000,
  
  // Google Maps (déjà configuré dans app.json)
  GOOGLE_MAPS_API_KEY: 'AIzaSyAzPxqQ9QhUq_cmXkkcE-6DcgJn-EDngzI',
};

export default Config;
