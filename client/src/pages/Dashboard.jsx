import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addTask = async () => {
    if (!title) return;

    try {
      await API.post("/tasks", {
        title,
      });

      setTitle("");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");

    window.location.href = "/";
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">
            Task Manager
          </h1>

          <button
            onClick={handleLogout}
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            Logout
          </button>
        </div>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter task..."
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="flex-1 border border-gray-300 p-3 rounded-lg outline-none"
          />

          <button
            onClick={addTask}
            className="bg-black text-white px-5 rounded-lg hover:bg-gray-800"
          >
            Add
          </button>
        </div>

        <div className="mb-4 text-gray-600">
          Total Tasks: {tasks.length}
        </div>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">
              No tasks yet
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task._id}
                className="bg-gray-50 border border-gray-200 p-4 rounded-xl flex justify-between items-center hover:shadow-md transition"
              >
                <p className="text-lg font-medium">
                  {task.title}
                </p>

                <button
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;