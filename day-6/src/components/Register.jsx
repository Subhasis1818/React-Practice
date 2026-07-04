import React, { useState } from 'react'

const Register = ({setToggle,setUsers,users}) => {
    let [formData,setFormData]=useState({
        username:"",
        email:"",
        password:"",
        image:""
    })
    console.log(users);
    const handleChange=(e)=>{
        let {name,value}=e.target;
        setFormData({...formData,[name]:value});

    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log("hello world");
        setUsers([...users,formData]);
        setFormData({
            username:"",
            email:"",
            password:"",
            image:""

        })

    }
    return (
    
    <div className='flex flex-col gap-2 items-center'>
      
      <form onSubmit={handleSubmit} action="" className='flex flex-col gap-4 w-70 h-90 border rounded items-center'>
         <h1>Register</h1> 
        <input value={formData.username} name="username" onChange={handleChange} className='p-2 rounded border w-60' type="text" placeholder='Enter username' />
        <input value={formData.email} name="email" onChange={handleChange} className='p-2 rounded border w-60' type="email" placeholder='Enter Email'  />
        <input value={formData.password} name='password' onChange={handleChange} className='p-2 rounded border w-60' type="password" placeholder='Enter password'  />
        <input value={formData.image} name="image" onChange={handleChange} className='p-2 rounded border w-60' type="url" placeholder='Enter image'  />
        <button className='bg-blue-700 text-white w-60 p-2 rounded '>Register</button>
        <p>Already have an account <span onClick={()=>{setToggle((prev)=>!prev)}} className='text-blue-500 cursor-pointer'>Login here</span></p>
      </form>
    </div>
  )
}

export default Register
