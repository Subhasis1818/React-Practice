import React from 'react'

const UserDashBoard = ({elem}) => {
  return (
    <div className='w-60 h-70 flex flex-col gap-1 border rounded p-2' >
      <img className='w-50 h-50 overflow-hidden' src={elem.image} alt="" />
      <div>
        <h2>Username:-{elem.username}</h2>
        <h2>Email:-{elem.email}</h2>
        <h2>Password:-{elem.password}</h2>
      </div>
    </div>
    
  )
}

export default UserDashBoard
