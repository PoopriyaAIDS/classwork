import axios from "axios"

const API = axios.create({
    baseURL: import.meta.env.DEV
        ? "http://localhost:5001"
        : "https://classwork-226z.vercel.app"
})

export default API;
