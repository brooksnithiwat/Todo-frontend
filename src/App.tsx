import { useEffect, useState } from "react";

type Task = {
  task_id: string;
  task_name: string;
  is_done: boolean;
};

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskName, setTaskName] = useState("");

  // Get all tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/tasks`);

      if (!response.ok) {
        throw new Error(`GET failed: ${response.status}`);
      }

      const data = await response.json();

      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  };

  // Get tasks when page loads
  useEffect(() => {
    fetchTasks();
  }, []);

  // Create task
  const createTask = async () => {
    if (!taskName.trim()) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          task_name: taskName,
          is_done: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`POST failed: ${response.status}`);
      }

      setTaskName("");

      await fetchTasks();
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  // Update task state
  const toggleTask = async (task: Task) => {
    try {
      console.log("Updating task:", task.task_id);
      console.log("New state:", !task.is_done);

      const response = await fetch(
        `${API_URL}/tasks/${task.task_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            is_done: !task.is_done,
          }),
        }
      );

      console.log("PUT status:", response.status);

      if (!response.ok) {
        throw new Error(`PUT failed: ${response.status}`);
      }

      await fetchTasks();
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  // Delete task
  const deleteTask = async (taskId: string) => {
    try {
      const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(`DELETE failed: ${response.status}`);
      }

      await fetchTasks();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  // Separate tasks
  const undoneTasks = tasks.filter(
    (task) => !task.is_done
  );

  const doneTasks = tasks.filter(
    (task) => task.is_done
  );

  return (
    <div className="min-h-screen">

      {/* Title */}
      <div className="flex items-center justify-center">
        <div className="font-bold text-3xl py-4">
          Todo Lists
        </div>
      </div>

      <hr className="border-gray-400" />

      <div className="flex flex-col items-center py-6 gap-8">

        {/* Create Task */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Input Your Task Here"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                createTask();
              }
            }}
            className="text-center border border-gray-800 rounded outline-none px-3 py-1"
          />

          <button
            onClick={createTask}
            className="border border-gray-800 rounded px-3 py-1 hover:bg-gray-100"
          >
            Add
          </button>
        </div>

        {/* Undone Tasks */}
        <div className="w-96">
          <h2 className="font-bold text-xl mb-3">
            Undone Tasks
          </h2>

          <div className="flex flex-col gap-2">
            {undoneTasks.map((task) => (
              <div
                key={task.task_id}
                className="flex items-center gap-2"
              >
                <input
                  type="checkbox"
                  className="size-4"
                  checked={task.is_done}
                  onChange={() => toggleTask(task)}
                />

                <span className="flex-1">
                  {task.task_name}
                </span>

                <button
                  onClick={() => deleteTask(task.task_id)}
                  className="border border-red-500 text-red-500 rounded px-2 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Done Tasks */}
        <div className="w-96">
          <h2 className="font-bold text-xl mb-3">
            Done Tasks
          </h2>

          <div className="flex flex-col gap-2">
            {doneTasks.map((task) => (
              <div
                key={task.task_id}
                className="flex items-center gap-2"
              >
                <input
                  type="checkbox"
                  className="size-4"
                  checked={task.is_done}
                  onChange={() => toggleTask(task)}
                />

                <span className="flex-1 line-through">
                  {task.task_name}
                </span>

                <button
                  onClick={() => deleteTask(task.task_id)}
                  className="border border-red-500 text-red-500 rounded px-2 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;