import { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState<string[]>([]);

  const addTask = () => {
    if (task.trim() === '') return;
    setTodos([...todos, task.trim()]);
    setTask('');
  };

  const deleteTask = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') addTask();
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-blue-400 to-purple-500 p-4">
      <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          To-Do List
        </h1>

        <div className="flex mb-6">
          <input
            type="text"
            placeholder="Enter a task"
            className="flex-1 p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-6 rounded-r-lg hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        <ul className="space-y-3 max-h-[60vh] overflow-y-auto">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex justify-between text-black items-center p-3 bg-gray-100 rounded-lg shadow-sm"
            >
              <span>{todo}</span>
              <button
                onClick={() => deleteTask(index)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
          {todos.length === 0 && (
            <li className="text-center text-gray-400">No tasks yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
