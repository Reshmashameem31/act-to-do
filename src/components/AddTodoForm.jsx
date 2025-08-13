
import{useState} from "react"

const AddTodoForm = (props) => {
  const act=props.act
  const setact=props.setact
  const[newact, setnewact]= useState("")
  const handleChange=(e)=>{
   setnewact(e.target.value)
  }
  const handleAdd=()=>{
        setact([...act,{id:act.length+1,activity:newact}])
        setnewact([])
  }
  return (
     <div className="flex flex-col gap-3">
                <h1 className="text-2xl font-medium">Manage Activities</h1>
                <div className="flex">
                <input value={newact} onChange={handleChange} type="text" className="border border-black bg-transparent p-1" placeholder="Next Activity?"></input>
                <button onClick={handleAdd} className="bg-black text-white p-1 border border-black">Add</button></div>
            </div>
  )
}

export default AddTodoForm