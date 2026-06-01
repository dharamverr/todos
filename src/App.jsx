import { useEffect, useState } from "react";
import "./App.css";
import TaskItems from "./TaskItems.jsx";
function App() {
  const [taskList, setTaskList] = useState([])
  const [createTask, setCreateTask] = useState('')
  const [validationError, setValidationError] = useState('')
  const BASE_URL = 'http://localhost:3000'
  //console.log(taskList)

  useEffect(() => {
    getTask()
  }, [])

  const getTask = async () => {
    try {
      const res = await fetch(`${BASE_URL}/tasks`)
      const data = await res.json()
      setTaskList(data.reverse())

    } catch (error) {

    }
  }

  const addTask = async (task) => {
    fetch(`${BASE_URL}/tasks` , {
      method: 'POST',
      headers: {"content-type":"application/json"},
      body: JSON.stringify(task)
    })
    getTask();
  }

  const updateTask = async ({id, ...updatedTask}) => {
    fetch(`${BASE_URL}/tasks/${id}` , {
      method: 'PATCH',
      headers: {"content-type":"application/json"},
      body: JSON.stringify(updatedTask)
    })
    getTask();
  }

  const deleteTask = async (id) => {
    fetch(`${BASE_URL}/tasks/${id}` , {
      method: 'DELETE'
    })
    getTask();
  }
  
  return (
    <div className="bg-cyan-200 w-full min-h-screen flex justify-center items-start ">
      <div className="w-full sm:p-8 p-6 m-4 sm:text-base text-sm sm:max-w-[600px] max-w-[400px] mt-15 min-h-fit bg-cyan-300 flex flex-col gap-4 rounded-md">
        <div className="flex gap-4 items-center font-medium">
          <svg
            className="h-8 w-8 stroke-current text-indigo-700"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <h1>My Tasks</h1>
        </div>
        <div className="flex flex-nowrap items-center sm:gap-3 gap-2 sm:p-2 p-1 border rounded-md border-cyan-700">
          <svg
            className="h-5 w-5 fill-current text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          <form action="" className="w-full flex flex-nowrap items-center relative" onSubmit={(e) => {
            e.preventDefault()
            if(!createTask) {
              setValidationError('Please enter your task.')
              return
            }
            const task = {value:createTask,completed:false}
            console.log(task)

            addTask(task);
            setCreateTask('')
          }}>
            <input
            type="text"
            value={createTask}
            name="task"
            placeholder="Add your task..."
            className="flex-1 outline-none"
            onChange={(e) => {setCreateTask(e.target.value)}}
          />
          <p className="absolute top-7 text-red-600 text-xs">{validationError}</p>
          <button className="ml-auto px-1 rounded-md cursor-pointer bg-cyan-400">
            Add
          </button>
          </form>
        </div>
        <div className="flex flex-col items-center gap-2">
          {
            taskList.map((task) => <TaskItems key={task.id} task={task} updateTask={updateTask} deleteTask={deleteTask}/>)
          }
        </div>
      </div>
    </div>
  );
}

export default App;
