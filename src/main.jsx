import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import axios from "axios";

axios.defaults.baseURL = "https://dummyjson.com/";
axios.defaults.timeout = 5000;
axios.defaults.headers = {
  Authorization: "Bearer auth_token",
};

axios.interceptors.request.use(
  (req) => {
    console.log(req);
    return {
      ...req,
      headers: { ...req.headers, Authorization: "Bearer auth" },
    };
  },
  (err) => console.log(err)
);

axios.interceptors.response.use((resp) => {
  console.log(resp);
  return { ...resp, name: "karthi" };
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
