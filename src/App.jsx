
import { useState } from 'react'
import './App.css'
import Footer from './Footer'
import Header from './Header'
import Home from './Home'
import LeftBar from './LeftBar'
import RightBar from './RightBar'



function App() {
  const [value,setValue]=useState("Hello World")

  // const obj={
  //   uName:'ash',
  //   age:21
  // }
  // console.log(obj.uName)
  // console.log(obj['uName'])

  // //destructure
  // let {uName,age}=obj
  // console.log(uName,age)
 

  return (
    <>

    <div className="row"> 
      {/* props */}
 <Header propValue={value} />
      <div style={{minHeight:'100vh'}} className="col-2 bg-warning"><LeftBar /></div>
      <div style={{minHeight:'100vh'}} className="col-8"> <Home /></div>
      <div style={{minHeight:'100vh'}} className="col-2 bg-info"> <RightBar /></div>
    </div>
   
   
    <Footer />
    
   
   
    </>
  )
}

export default App
