import { memo } from 'react'

import TodoItem from './TodoItem'

const TodoList = (props) => {

   const {
      tasks = [],
      filteredTasks,
      oneDeleteTaskButton,
      toggleTask,
      firstIncomleteTaskId,
      firstIncompleteTaskRef
   } = props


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
               ref={task.id === firstIncomleteTaskId ? firstIncompleteTaskRef : null}
               oneDeleteTaskButton={oneDeleteTaskButton}
               toggleTask={toggleTask}
               id={task.id}
               title={task.title}
               isDone={task.isDone}
            />
         ))}
      </ul>
   )
}
export default memo(TodoList)