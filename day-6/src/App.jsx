import React, { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import UserDashBoard from './components/UserDashBoard';
const App = () => {
  let [toggle,setToggle]=useState(false);
  const [users,setUsers]=useState([]);
  return (
    <div className='h-screen w-screen flex flex-col gap-2 items-center justify-center'>
      {
        true?<Register users={users} setUsers={setUsers} setToggle={setToggle}/>:"hello" 
      }
      <div className='w-screen p-2 flex flex-wrap gap-2'>
        {
        users.map((elem)=>{
          return <UserDashBoard elem={elem} />
        })
      }
      </div>
    </div>
  )
}

export default App
