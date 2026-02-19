import React from 'react'
import { useState } from 'react'
import TodoList from '../components/TodoList'
import CompletedTasksModal from '../components/CompletedTasksModal'
import { getCompletedTodos } from '../services/todoService'

export default function Dashboard() {

    const [completedTodos, setCompletedTodos] = useState([]);

    const openCompleted = () => {
        getCompletedTodos.then((response) => {
            setCompletedTodos(response.data);
            const modal = new window.bootstrap.Modal(document.getElementById('completedModal'));
        })
        .catch(() => {
            alert('Unable to fetch completed Todos');
        })
    }


  return (
    <div className='container mt-4'>
        <h3>My TODOS</h3>
        <TodoList openCompleted={openCompleted}></TodoList>
        <CompletedTasksModal completedTodos={completedTodos}></CompletedTasksModal>
    </div>
  )
}
