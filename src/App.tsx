import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// Backend URL
const API_URL = "https://final-backend-bunjan-1.onrender.com/todos";

interface Todo {
  id: number;
  title: string;
  task: string;
  status: string;
}

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  const loadTodos = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodos(res.data);
    } catch (err) {
      console.error("Error loading todos:", err);
    }
  };

  const addTodo = async () => {
    if (!task.trim()) return;
    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, { title: task, task, status: "pending" });
        setEditId(null);
      } else {
        await axios.post(API_URL, { title: task, task });
      }
      setTask("");
      loadTodos();
    } catch (err) {
      console.error("Error adding/updating todo:", err);
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      loadTodos();
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  const startEdit = (todo: Todo) => {
    setTask(todo.task);
    setEditId(todo.id);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div className="container">
      <h1 className="title">✨ Professional To-Do App ✨</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="task-input"
        />
        <button onClick={addTodo} disabled={!task.trim()} className="btn">
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {todos.length === 0 && <p className="no-tasks">No tasks yet! Add something cool 😎</p>}

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-card">
            <span className="todo-text">{todo.task}</span>
            <div className="actions">
              <button className="edit-btn" onClick={() => startEdit(todo)}>Edit</button>
              <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
