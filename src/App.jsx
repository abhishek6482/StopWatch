import { useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [time, setTime] = useState(0)
  let ref= useRef(null);
  
  let start=()=>{
      if (!ref.current) {
        ref.current=setInterval(()=>{
         setTime(time=>time+1);
        },1000);
      }
  };

  let stop=()=>{
    clearInterval(ref.current);
    ref.current=null
  };
  
  let reset=()=>{
    stop();
    setTime(0);
  }; 
  return (
    <>
      <h1>StopWatch : {time}</h1>
     <button onClick={start}>start</button>
     <br />
     <br />
     <button onClick={stop}>stop</button>
     <br />
     <br />
     <button onClick={reset}>reset</button>

    </>
  )
}

export default App
