import { useState } from 'react';

function App() {
  // I will store the current input value here.
  const [text, setText] = useState('');

  // I will store all todo items here.
  const [todos, setTodos] = useState([]);

  // I will update text whenever the user types.
  function handleInputChange(event) {
    setText(event.target.value);
  }

  // I will add a new todo when the form is submitted.
  function handleSubmit(event) {
    // I will stop browser refresh.
    event.preventDefault();

    // I will not add an empty todo.
    if (text.trim() === '') {
      return;
    }

    // I will create a new todo object.
    const newTodo = {
      id: Date.now(),
      title: text,
      completed: false,
    };

    // I will add the new todo to the todo list.
    setTodos([...todos, newTodo]);

    // I will clear the input after adding.
    setText('');
  }

  // I will toggle completed status.
  function handleToggleTodo(id) {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    setTodos(updatedTodos);
  }

  // I will delete one todo.
  function handleDeleteTodo(id) {
    const filteredTodos = todos.filter((todo) => todo.id !== id);

    setTodos(filteredTodos);
  }

  return (
    <div className="app">
      <div className="card">
        <h1>React Todo App</h1>

        <p className="subtitle">React without Vite, using Webpack and Babel</p>

        <form onSubmit={handleSubmit} className="form">
          <input
            value={text}
            onChange={handleInputChange}
            placeholder="Enter a todo"
          />

          <button type="submit">Add</button>
        </form>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                />

                <span className={todo.completed ? 'completed' : ''}>
                  {todo.title}
                </span>
              </label>

              <button
                className="delete-button"
                onClick={() => handleDeleteTodo(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="empty-message">No todos yet. Add your first todo.</p>
        )}
      </div>
    </div>
  );
}

export default App;
