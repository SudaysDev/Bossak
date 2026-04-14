import React, { useEffect } from 'react'
import { useContext } from "react";
import { UserContext } from '../App';
import { create } from "zustand";
import { delData, getData, type IData } from '../Store/Store';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../Slicer/Slicer';


const Home = () => {
  const {data, isLoading, isError} = useSelector((state: RootState)=> state.LogicksStore)
  const dispatch = useDispatch()
  useEffect(()=>
  {
    dispatch(getData())
  }, [])


  if(isLoading){
    return (
        <div>Loading...</div>
    )
  }

  if(isError){
    return (
        <div className='text-red-600'>ERORR!</div>
    )
  }
  
  return (
    <>
    <div className='flex flex-wrap gap-[50px] items-center w-full'>
      {data.map((e:IData, i:number)=>
      {
        return (
          <div key={i} className='shadow shadow-gray-200 rounded-[10px] p-[20px] flex flex-col items-center'>
              <h1>{e.name}</h1>
              <p>{e.isCompleted? "Active" : "Inactive"}</p>
              <h1>{e.description}</h1>
              <button className='bg-red-500 text-white p-[10px] rounded-[10px] font-bold text-[17px]' onClick={()=>dispatch(delData(e.id))}>DELETE</button>
          </div>
        )
      })}

    </div>
      
    </>
    
  )
}

export default Home

