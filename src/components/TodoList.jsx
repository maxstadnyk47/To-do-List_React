import { memo, useContext } from 'react'
import { TasksContext } from '../context/TasksContext'
import TodoItem from './TodoItem'

const TodoList = () => {

   const {
      // tasks = [],
      // filteredTasks,
      // oneDeleteTaskButton,
      // toggleTask,
      // firstIncomleteTaskId,
      // firstIncompleteTaskRef

      tasks,
      filteredTasks
   } = useContext(TasksContext)


   const hasTasks = tasks.length > 0
   const isEmptyFilteredTasks = filteredTasks?.length === 0


   if (!hasTasks) {
      return (
         <div className="todo__empty-message">there are no tasks yet</div>
      )
   }

   if (hasTasks && isEmptyFilteredTasks) {
      return <div className="todo__empty-message">Tasks not found</div>

   }

   return (

      <ul className='todo__list'>
         {(filteredTasks ?? tasks).map((task) => (
            <TodoItem
               className="todo__item"
               key={task.id}
               // ref={task.id === firstIncomleteTaskId ? firstIncompleteTaskRef : null}
               // oneDeleteTaskButton={oneDeleteTaskButton}
               // toggleTask={toggleTask}
               id={task.id}
               title={task.title}
               isDone={task.isDone}
            />
         ))}
      </ul>
   )
}
export default memo(TodoList)