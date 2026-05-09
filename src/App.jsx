import { useState } from "react";

function App() {

  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // ADD TASK
  function addTask() {

    if (input.trim() === "") {
      return;
    }

    setTasks([...tasks, input]);

    setInput("");
  }

  // DELETE TASK
  function deleteTask(index) {

    let newTasks = tasks.filter((task, i) => i !== index);

    setTasks(newTasks);
  }

  return (

    <div className="bg-gray-900 min-h-screen flex justify-center items-center px-4">

      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <h1 className="text-4xl font-bold text-white text-center mb-6">
          📝 Todo App
        </h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-6">

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter Your Task..."
            className="flex-1 p-3 rounded-lg outline-none text-white"
          />

          <button
            onClick={addTask}
            className="bg-green-500 hover:bg-green-600 text-white px-5 rounded-lg transition"
          >
            Add
          </button>

        </div>

        {/* Task List */}
        <ul className="space-y-3">

          {tasks.map((task, index) => (

            <li
              key={index}
              className="bg-gray-700 text-white p-4 rounded-xl flex justify-between items-center"
            >

              <span>{task}</span>

              <button
                onClick={() => deleteTask(index)}
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg transition"
              >
                ❌
              </button>

            </li>

          ))}

        </ul>

      </div>

    </div>
  );
}

export default App;