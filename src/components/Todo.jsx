import { useContext } from 'react'
import AddTaskForm from './AddTaskForm'
import SearchTaskForm from './SearchTaskForm'
import TodoInfo from './TodoInfo'
import TodoList from './TodoList'
import Button from './Button'
import { TasksContext } from '../context/TasksContext'

const Todo = () => {

const { firstIncompleteTaskRef } = useContext(TasksContext)


   return (
      <div className="todo">
         <h1 className="todo__title">To Do List</h1>
         <AddTaskForm
            // addTask={addTask}
            // newTaskTitle={newTaskTitle}
            // setNewTaskTitle={setNewTaskTitle}
            // newTaskInputRef={newTaskInputRef}
         />
         <SearchTaskForm
            // searchQuery={searchQuery}
            // setSearchQuery={setSearchQuery}
         />
         <TodoInfo
         // total={tasks.length}
         // done={doneTasks}
         // handleDelete={deleteAllTasks}
         />

         <Button onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({ behavior: 'smooth' })} >
            Show first incomplete task
         </Button>


         <TodoList
         // tasks={tasks}
         // filteredTasks={filteredTasks}
         // firstIncompleteTaskRef={firstIncompleteTaskRef}
         // firstIncomleteTaskId={firstIncomleteTaskId}
         // oneDeleteTaskButton={deleteTask}
         // toggleTask={toggleTaskComplete}
         />
      </div>
   )
}

export default Todo
