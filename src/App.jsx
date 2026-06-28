import { useEffect } from 'react';
import { useMemo } from 'react';
import { useState } from 'react'
import {io} from "socket.io-client"
function App() {
  const socket=useMemo(()=>io("http://localhost:3000"),[]) 
  const [messageInput,setMessageInput]=useState("")

  const sendMessageHandler=()=>{
   socket.emit("message",messageInput);
   setMessageInput("")
  }


  useEffect(()=>{
    socket.on("connect",()=>{
      console.log("connected",socket.id);      
    });
    socket.on("recieve-message",(s)=>{
      console.log(s);
      
    })


    return ()=>{
      socket.disconnect();
    }
  },[])
  return (
    <>
  <div className='h-[100vh] flex justify-center items-center' >
    <div className='flex gap-4'>
    <input value={messageInput} className='border rounded-md' onChange={(e)=>{setMessageInput(e.target.value)}}/>
    <button onClick={()=>{sendMessageHandler()}}>Send</button>
    </div>
  </div>
    </>
  )
}

export default App
