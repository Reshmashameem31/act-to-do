import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Signup = (props) => {
  const navigate=useNavigate()
  const users=props.users
  const setusers=props.setusers
    const[eusername,seteusername]=useState()
    const[epassword,setepassword]=useState()
     function handleuserinput(e){
       seteusername(e.target.value)
  }
  function handleuserpassword(e){
     setepassword(e.target.value)
  }
  function adduser(){
    setusers([...users,{username:eusername,password:epassword}])
    navigate("/")
  }
  return (
    <div className='bg-black p-10'>
        <div className='bg-[#EFEFEF] p-10 border rounded-md'>
            <h1 className='text-3xl font-medium '>Hey hi!</h1>
            <p>Sign up:)</p>
            <div className='flex my-2 flex-col gap-2'>
             <input 
             type='text'
             className='w-52 border-black p-1 bg-transparent border rounded-md'
             placeholder='name'onChange={handleuserinput}
             ></input>
             <input 
             type='text'
             className='w-52 border-black p-1 bg-transparent border rounded-md'
             placeholder='password' onChange={handleuserpassword}
             ></input>
             <input 
             type='text'
             className='w-52 border-black p-1 bg-transparent border rounded-md'
             placeholder='Confirm password'
             ></input>
             <button className='bg-[#FCA201] w-24 p-1 rounded-md' onClick={adduser}>
                Sign up
             </button>
             <p>Already have an account?<Link to={"/"} className='underline'>Login</Link> </p>
            </div>
        </div>
    </div>
  )
}

export default Signup