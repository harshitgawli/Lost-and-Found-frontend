const API_BASE_URL = import.meta.env.PROD
  ? "https://lost-and-found-fgm9.onrender.com"
  : "http://localhost:8080";

export default API_BASE_URL;