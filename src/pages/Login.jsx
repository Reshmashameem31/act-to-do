import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Login = (props) => {
  const navigate=useNavigate()
  const[eusername,seteusername]=useState()
  const[epassword,setepassword]=useState()
   const[ruser,setruser]=useState(true)
   const users=props.users
   
  
  function handleuserinput(e){
       seteusername(e.target.value)
  }
  function handleuserpassword(e){
     setepassword(e.target.value)
  }
  function checkuser(){
    var userfound=false
      users.forEach(function(item){
        if(item.username===eusername && item.password===epassword){
          console.log("Login Successful")
          userfound=true
         navigate("/landing",{state:{user:eusername}})
        }
        if(userfound===false)
       console.log("login failed")
           setruser(false)
      })

      
  }
  return (
    <div>
          <div className='bg-black p-10'>
        <div className='bg-[#EFEFEF] p-10 border rounded-md'>
            <h1 className='text-3xl font-medium '>Hey hi!</h1>
            {ruser? <p>I help you manage your activities after you login:)</p>:<p className='text-red-500'>Please Sign Up before you login</p>}
           
            <div className='flex my-2 flex-col gap-2'>
             <input 
             type='text'
             className='w-52 border-black p-1 bg-transparent border rounded-md'
             placeholder='name' onChange={handleuserinput}
             ></input>
             <input 
             type='text'
             className='w-52 border-black p-1 bg-transparent border rounded-md'
             placeholder='password' onChange={handleuserpassword}
             ></input>
             
             <button className='bg-[#8272DA] w-24 p-1 rounded-md' onClick={checkuser}>
                Login
             </button>
             <p>Don't have an account?<Link to={"/signup"} className='underline'>Sign Up</Link> </p>
            </div>
        </div>
    </div>

    </div>
  )
}

export default Login