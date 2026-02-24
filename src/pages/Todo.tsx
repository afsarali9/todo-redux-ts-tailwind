import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTask, checkTask, removeTask } from "../feature/todo/todoSlice"
import type { RootState } from "../store"

const Todo = () => {
  const [task, setTask] = useState<string>('')
  const dispatch = useDispatch()
  const todos = useSelector((state: RootState) => state.todo)

  const handleAdd = () => {
    const trimmedTask = task.trim()
    if (!trimmedTask) return

    const duplicate = todos.some(
      todo => todo.task.toLowerCase() === trimmedTask.toLowerCase()
    )
    if (duplicate) {
      alert(`${task} already exist!`)
      setTask('')
      return
    }
    dispatch(addTask(trimmedTask))
    setTask('')
  }
  return (
    <div className="w-screen h-screen bg-lime-50">
      <div className="w-[50%] ml-auto mr-auto pt-5 pb-5 flex justify-between">
        <input
          value={task}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTask(e.target.value)}
          type="text"
          placeholder="Add Todo"
          className="bg-white border-solid border-2 border-black p-2 w-[70%]"
        />
        <button className="bg-black text-white p-2 w-[25%]" onClick={handleAdd}>Add Task</button>
      </div>
      <div className="w-screen mr-auto ml-auto">
        {
          todos.length > 0 && (
            todos.map(({ id, task, complete }) =>
              <div key={id} className="w-[50%] ml-auto mr-auto flex justify-between items-center pb-1">
                <div className={`w-[70%] ${complete && "line-through"}`}>{task}</div>
                <div className="w-[25%] flex justify-between">
                  <button className={`text-white p-2 w-[59%] ${complete ? 'bg-green-700' : 'bg-blue-600'}`} onClick={() => dispatch(checkTask(id))}>{complete ? 'Complete' : 'Incomplete'}</button>
                  <button className="text-white p-2 bg-red-600 w-[40%]" onClick={() => dispatch(removeTask(id))}>Delete</button>
                </div>
              </div>
            )
          )
        }
      </div>
    </div>
  )
}
export default Todo