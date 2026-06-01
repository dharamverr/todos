import React from 'react'

export default function TaskItems({task,deleteTask,updateTask}) {
    const {id,value,completed} = task
  return (
    <>
     <input type="checkbox" id={id} className="hidden" checked={completed} onChange={() => updateTask({id, completed: !completed})}/>

          <label htmlFor={id} className="flex gap-3 h-10 w-full items-center rounded hover:bg-cyan-500">
            {/* <span className="w-5 h-5 cursor-pointer items-center justify-center rounded-full border-2 border-gray-500 text-transparent"> */}
            <span  className={`flex w-5 h-5 cursor-pointer items-center justify-center rounded-full border-2 ${
    completed
      ? "bg-cyan-500 border-cyan-500 text-white"
      : "border-gray-500 text-transparent"
  }`}>
              <svg
                className="h-4 w-4 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <p className={`flex-1 ${completed ? "line-through text-gray-500" : ""}`}>{value}</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ml-auto h-5 w-5 cursor-pointer text-red-400 hover:text-red-500"
              onClick={() => deleteTask(id)}
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </label>
    </>
  )
}
