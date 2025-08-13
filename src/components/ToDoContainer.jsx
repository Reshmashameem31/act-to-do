import AddTodoForm from "./AddTodoForm"
import TodoList from "./TodoList"
import {useState} from "react"
const ToDoContainer = () => {
  const[act,setact]=useState([{
       id:1,
       activity:"Go for a walk"
    },
     {
        id:2,
        activity:"Have breakfast"
     },
       {
        id:3,
        activity:"Take a shower"
     }
])
  return (
     <div >
        <div className="flex gap-5 flex-wrap">
        <AddTodoForm act={act} setact={setact}/>   
      <TodoList act={act} setact={setact}/>
      </div> 
      </div>
  )
}

export default ToDoContainer