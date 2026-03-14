import api from "./backendless";

export async function sendRequestSample(data: {
  name: string;
  company: string;
  country: string;
  email: string;
  message: string;
}) {
  const res = await api.post("/data/requestsample", data);

  return res.data;
}
