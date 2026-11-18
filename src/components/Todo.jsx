import { useState } from 'react'
import AddTaskForm from './AddTaskForm'
import SearchTaskForm from './SearchTaskForm'
import TodoInfo from './TodoInfo'
import TodoList from './TodoList'

const Todo = () => {
   const [tasks, setTasks] = useState([
      { id: 'task-1', title: 'buy milk', isDone: false },
      { id: 'task-2', title: 'buy apple', isDone: true },
   ])
   const [newTaskTitle, setNewTaskTitle] = useState('')

   const deleteAllTasks = () => {
      const isConfirmed = confirm('Are you sure you want ti deleta all?')

      if (isConfirmed) {
         setTasks([])
      }

   }

   const deleteTask = (taskId) => {
      setTasks(
         tasks.filter((task) => task.id !== taskId)
      )
   }

   const toggleTaskComplete = (taskId, isDone) => {

      setTasks(
         tasks.map((task) => {
            if (task.id === taskId) {
               return { ...task, isDone }
            }
            return task
         })
      )
   }

   const filterTasks = (query) => {
      console.log(`search: ${query}`)
   }

   const addTask = () => {
      if (newTaskTitle.trim().length === 0) return

      const newTask = {
         id: crypto?.randomUUID() ?? Date.now().toString(),
         title: newTaskTitle,
         isDone: false
      }

      setTasks([...tasks, newTask])
      setNewTaskTitle('')
   }


   return (
      <div className="todo">
         <h1 className="todo__title">To Do List</h1>
         <AddTaskForm
            addTask={addTask}
            newTaskTitle={newTaskTitle}
            setNewTaskTitle={setNewTaskTitle}
         />
         <SearchTaskForm
            onSearchInput={filterTasks}
         />
         <TodoInfo
            total={tasks.length}
            done={tasks.filter((task) => task.isDone).length}
            handleDelete={deleteAllTasks}
         />
         <TodoList
            tasks={tasks}
            oneDeleteTaskButton={deleteTask}
            toggleTask={toggleTaskComplete}
         />
      </div>
   )
}
export default Todo