import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  /* LOAD TODOS */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(saved);
  }, []);

  /* SAVE TODOS */
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  /* ADD / UPDATE TODO */
  const addTodo = () => {
    if (!text.trim()) return;

    if (editId) {
      setTodos(
        todos.map((t) =>
          t.id === editId ? { ...t, text } : t
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now(), text, completed: false },
      ]);
    }

    setText("");
  };

  /* DELETE */
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  /* COMPLETE */
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  /* EDIT */
  const editTodo = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  return (
    <div style={styles.app}>
      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        ✅ Todo App
      </motion.h1>

      {/* INPUT */}
      <motion.div style={styles.inputBox} layout>
        <input
          style={styles.input}
          placeholder="Enter todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <motion.button
          style={styles.addBtn}
          whileTap={{ scale: 0.9 }}
          onClick={addTodo}
        >
          {editId ? "Update" : "Add"}
        </motion.button>
      </motion.div>

      {/* TODO LIST */}
      <AnimatePresence>
        {todos.map((todo) => (
          <motion.div
            key={todo.id}
            style={{
              ...styles.todo,
              background: todo.completed ? "#d1fae5" : "#ffffff",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            whileHover={{ scale: 1.02 }}
          >
            <span
              style={{
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
                cursor: "pointer",
              }}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>

            <div>
              <button
                style={styles.iconBtn}
                onClick={() => editTodo(todo)}
              >
                ✏️
              </button>
              <button
                style={styles.iconBtn}
                onClick={() => deleteTodo(todo.id)}
              >
                ❌
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default App;

/* 🎨 STYLES */
const styles = {
  app: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#6366f1,#22c55e)",
    padding: 30,
    fontFamily: "Segoe UI, Arial",
    color: "white",
  },
  inputBox: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    border: "none",
    outline: "none",
    fontSize: 16,
  },
  addBtn: {
    padding: "12px 20px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    fontSize: 16,
  },
  todo: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    marginBottom: 10,
    borderRadius: 12,
    color: "black",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
  iconBtn: {
    marginLeft: 8,
    cursor: "pointer",
    border: "none",
    background: "transparent",
    fontSize: 18,
  },
};
