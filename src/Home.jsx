import React from 'react'
import { useState,useEffect } from 'react'



const Home = () => {
  const [variable,setVariable]=useState(0)
  const [value,setValue]=useState('')//for inputt


  useEffect(()=>{
  setVariable(variable+1)


  },[value])
  
    const btnClick=(name,age)=>{
        console.log(name,age)
        // alert('Not Baad')
  setVariable(variable+1)

    }
  return (
    <div>
      <button onClick= {()=> btnClick('ashkar','21')} className='btn btn-danger'>Click to See</button>
      <h1>{variable}</h1>
      <input onChange={(event)=> setValue(event.target.value)} className='form-control w-25' type="text" placeholder='enter'/>
      <h1>{value}</h1>
    </div>
  )
}

export default Home
