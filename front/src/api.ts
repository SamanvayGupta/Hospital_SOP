import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": import.meta.env.VITE_BACKEND_API_KEY,
  },
});

export async function askHospitalSOP(payload: {
  state: string;
  city: string;
  hospital: string;
  question: string;
}) {
  const response = await API.post("/ask", payload);
  return response.data;
}
