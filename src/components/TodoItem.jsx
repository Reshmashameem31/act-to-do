
   import { MdCancel} from 'react-icons/md'; // For Material Design icons
const TodoItem = (props) => {
    
    const act=props.act
    const setact=props.setact
   function handleDelete(id){
    var temparr=act.filter(function(item){
        if(item.id===id){
            return false
        }
        else{
            return true
        }
        
    })
    setact(temparr)
   }
  return (
    <div className="flex justify-between">
   <p>{props.index+1}.{props.item.activity}</p>
   <button className="text-red-500" onClick={()=>handleDelete(props.id)}><MdCancel/></button></div>
  )
}

export default TodoItem