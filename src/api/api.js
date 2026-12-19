import axios from "axios";

// json-server runs on port 3001 (npm run server)
const api = axios.create({ baseURL: "http://localhost:3001", timeout: 8000 });
export default api;
