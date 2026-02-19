import axios from "axios";
import { getUser } from "../utils/auth";

const API_CURL = "http://localhost:8080/api/todos"

const auth = {
    headers: authHeader()
}

export const getTodos = () => {
    axios.get(API_CURL, auth);
}

export const addTodo = (data) => {
    axios.post(API_CURL, data, auth);
}

export const getCompletedTodos = () => {
    axios.get(`${API_CURL}/completed`, auth)
}

export const updateTodo = (data) => {
    axios.put(`${API_CURL}/${data.id}`, data.text, auth)
}

export const completeTodo = (data) => {
    axios.put(`${API_CURL}/${data.id}/complete`, data, auth);
}

export const deleteTodo = (data) => {
    axios.delete(`${API_CURL}`)
}

const authHeader = () => {
    const user = getUser();
    return {
        authorization: 'Bearer ${user.token}'
    };
}