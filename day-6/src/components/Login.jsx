import React from 'react'

const Login = ({setToggle}) => {
  return (
    <div className='flex flex-col gap-2 items-center'>
      
      <form action="" className='flex flex-col gap-4 w-70 h-60 border rounded items-center'>
         <h1>Login</h1> 
        <input className='p-2 rounded border w-60' type="text" placeholder='Enter username' />
        <input className='p-2 rounded border w-60' type="password" placeholder='Enter password'  />
        <button className='bg-blue-700 text-white w-60 p-2 rounded '>Login</button>
        <p>Don't have an account <span onClick={()=>{
            setToggle((prev)=>!prev);
        }} className='text-blue-500 cursor-pointer'>Register here</span></p>
      </form>
    </div>
  )
}

export default Login
