// config.js
const CONFIG = {
    API_BASE: "https://wecare-hospital-1.onrender.com" // Update or override here
};

// If running in a bundled environment, fallback gracefully:
const API_BASE =
    (typeof process !== "undefined" && process.env?.API_BASE_URL) ||
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_BASE_URL) ||
    (typeof window !== "undefined" && window.CONFIG?.API_BASE) ||
    "https://wecare-hospital-1.onrender.com";