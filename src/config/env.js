// // Environment configuration

// const ENV = {
//   development: {
//     API_URL: 'http://localhost:3000/api',
//     NODE_ENV: 'development',
//   },
//   production: {
//     API_URL: process.env.REACT_APP_API_URL || 'https://api.example.com',
//     NODE_ENV: 'production',
//   },
// };

// const currentEnv = process.env.NODE_ENV || 'development';
// const config = ENV[currentEnv];

// export default config;
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
