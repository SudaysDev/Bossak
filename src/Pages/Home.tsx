import React from 'react'
import { useContext } from "react";
import { UserContext } from '../App';


const Home = () => {
  const user  = useContext(UserContext)
  
  return (
    <div>
      <div>
        <h1>{user?.name}</h1>
        <h1>{user?.id}</h1>
        <h1>{user?.age}</h1>
      </div>
    </div>
  )
}

export default Home
