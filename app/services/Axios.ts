import axios from "axios";

export const Axios = axios.create({
  baseURL: "https://695dfc082556fd22f676ed3e.mockapi.io",
  headers: { "Content-Type": "application/json" },
});

export default Axios;
