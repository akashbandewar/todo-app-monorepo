import React from "react";
import { useState, useEffect } from "react";
import { getTodos, addTodo, deleteTodo, completeTodo, updateTodo } from "../services/todoService";
import Button from "./Button";

export default function TodoList({ openCompleted }) {
  const [todos, setTodos] = useState([]);
  const [newText, setNewText] = useState('');
  const [editId, setEditId] = useState();
  const [editText, setEditText] = useState('');

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = () => {
    getTodos
      .then((response) => {
        setTodos(response.data);
      })
      .catch(() => {
        alert("failed to load todos");
      });
  };

  const handleAdd = () => {
    if(!newText.trim()) {
        alert('Please enter some text');
        return;
    }
    addTodo({ title: newText })
      .then(() => {
        alert("Added into the lsit");
        setNewText("");
        loadTodos();
      })
      .catch(() => {
        alert("failed to add into the list");
      });
  };

  const handleUpdate = (id) => {
    updateTodo(id, {title: editText})
    .then(() => {
        alert('Task Updated');
        setEditText('');
        setEditId(null);
        loadTodos();
    })
    .catch(() => {
        alert('Failed to update task');
    })
  }

  const handleComplete = (id) => {
    completeTodo(id)
    .then(() => {
        alert('Task marked as completed.');
        loadTodos();
    })
    .catch(() => {
        alert('failed to complete the task');
    })
  }

  const handleDelete = (id) => {
    if(window.confirm('Delete this task?')) {
        deleteTodo(id)
        .then(() => {
            alert('Task deleted');
            loadTodos();
        })
        .catch(() => {
            alert('Failed to delete the task');
        })
    }
  }

  const onEditClick = (task) => {
    setEditId(task?.id);
    setEditText(task.title);
  }

  return (
    <>
        {/* Add New Todo */}
      <div className="row mb-3">
        <div className="col-md-8">
          <input
            type="text"
            value={newText}
            onChange={(e) => {
              setText(e.target.value);
            }}
            className="form-control"
          />
        </div>
        <div className="col-md-4">
          <Button
            className="btn btn-success mt-2"
            text="Add Item"
            onClick={handleAdd}
          ></Button>
          <Button
            className="btn btn-secondary mt-2 ms-2"
            text="Show Completed Tasks"
            onClick={openCompleted}
          ></Button>
        </div>
      </div>

      <table className="table table-bordered-table-hover">
        <thead className="table-dark">
            <tr>
                <th>#</th>
                <th>Task</th>
                <th>Created At</th>
                <th>Last Modified At</th>
                <th width='220'>Actions</th>
            </tr>
        </thead>
        <tbody>
            {todos.filter(t => !t.completed).map((task, index) => (
                <tr key={task.id}>
                    <td>{index+ 1}</td>
                    <td>
                        {editId === task.id ? (
                            <input type="text" className="form-control" value={editText} onChange={(e) => {setEditText(e.target.value)}}/>
                        ) : (
                            task.title
                        )}
                    </td>
                    <td>todo.createdAt</td>
                    <td>todo.updatedAt</td>

                    {/* Action Buttons */}
                    <td>
                        {!(editId === task.id) ? (
                            <Button className="btn btn-warning btn-sm me-1" text="Edit" onClick={onEditClick(task)}></Button>
                        ) : (
                            <Button className="btn btn-priamry btn-sm me-1" text="Update" onClick={handleUpdate(task.id)}></Button>
                        )}
                        <Button className="btn btn-success btn sm me-1" text='Complete' onClick={handleComplete(task.id)}></Button>
                        <Button className="btn btn-danger btn-sm" text="Delete" onClick={handleDelete(task.id)}></Button>
                    </td>
                </tr>
            ))}

            {todos.filter(t => !t.completed).length === 0 && (
                <tr>
                    <td colSpan="5" className="text-center"> No Pending Tasks</td>
                </tr>
            )}
        </tbody>
      </table>
    </>
  );
}
