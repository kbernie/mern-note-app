import axios from "axios";


// base url made dynamic - check if the app is in prod or dev, then adjust the url accordingly. If it's dev then it will be loclhost; 
const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api"

const api = axios.create({
    baseURL: BASE_URL,
});

export default api;