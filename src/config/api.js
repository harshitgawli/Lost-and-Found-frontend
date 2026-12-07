const API_BASE_URL = import.meta.env.PROD
  ? "https://YOUR-BACKEND-NAME.onrender.com"
  : "http://localhost:8080";

export default API_BASE_URL;