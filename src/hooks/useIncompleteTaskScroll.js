import { useRef } from "react"


const useIncompleteTaskScroll = (tasks) => {
   const firstIncompleteTaskRef = useRef(null)
   const firstIncomleteTaskId = tasks.find(({ isDone }) => !isDone)?.id

   return {
      firstIncompleteTaskRef,
      firstIncomleteTaskId
   }
}

export default useIncompleteTaskScroll