
import { memo, useMemo, useContext } from 'react'
import { TasksContext } from '../context/TasksContext'

const TodoInfo = () => {
   const {
      // total,
      // done,
      // handleDelete

      tasks,
      deleteAllTasks
   } = useContext(TasksContext)

   const total = tasks.length
   const hasTasks = total > 0
   const done = useMemo(() => {
      return tasks.filter((task) => task.isDone).length
   })

   return (
      <div className="todo__info">

         <div className="todo__total-tasks">Done {done} from {total} </div>

         {hasTasks && (<button onClick={deleteAllTasks}
            className="todo__delete-all-button"
            type="button"
         >
            Delete all
         </button>)}

      </div>

   )

}

export default memo(TodoInfo)