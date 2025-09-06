import { useState } from 'react'
import './App.css'

function App() {

  let [Counter,setCounter] = useState(0)


  function addValue(){
    console.log(Counter);
    Counter++;
    setCounter(Counter=>Counter+1);
  }

  function removeValue(){
    Counter--;
    setCounter(Counter);
  }


  return (
    <>
     <h1>Sasank Sekhar Badatya</h1>
     <h3>Counter value {Counter}</h3>
     <button onClick={addValue}>Add value</button> <br />
     <button onClick={removeValue}>Remove value</button>
     <p>Value is {Counter}</p>
    </>
  )
}

export default App
