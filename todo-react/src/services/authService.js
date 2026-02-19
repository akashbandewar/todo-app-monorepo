import axios from "axios"

const API_CURL = "http://localhost:8080/api/auth"

export const login = (data) => {
    axios.post(`${API_CURL}/login`, data);
}

export const register = () => {
    axios.post(`${API_CURL}/register`, data);
}