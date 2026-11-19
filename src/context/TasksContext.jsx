import { createContext } from 'react'
import useTasks from '../hooks/usetasks'
import useIncompleteTaskScroll from '../hooks/useIncompleteTaskScroll'

export const TasksContext = createContext({})

export const TasksProvider = (props) => {
   const { children } = props

   const {
      tasks,
      filteredTasks,

      deleteAllTasks,
      deleteTask,
      toggleTaskComplete,

      newTaskTitle,
      setNewTaskTitle,
      searchQuery,
      setSearchQuery,
      newTaskInputRef,
      addTask
   } = useTasks()

   const {
      firstIncomleteTaskId,
      firstIncompleteTaskRef,
   } = useIncompleteTaskScroll(tasks)




   return (
      <TasksContext.Provider
         value={{
            tasks,
            filteredTasks,
            firstIncomleteTaskId,
            firstIncompleteTaskRef,
            deleteAllTasks,
            deleteTask,
            toggleTaskComplete,

            newTaskTitle,
            setNewTaskTitle,
            searchQuery,
            setSearchQuery,
            newTaskInputRef,
            addTask
         }}
      >
         {children}
      </TasksContext.Provider>
   )
}