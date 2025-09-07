import { useState } from 'react'
import './App.css'
import Btn from './components/btn'
import DivBox from './components/DivBox'

function App() {
  const [color,setBgColor] = useState("lavender")

  return (
    <>
      <DivBox bgColor={color}>
        <Btn text="Red" bgColor="red" onClick={()=>setBgColor("red")}/>
        <Btn text="Blue" bgColor="blue" onClick={()=>setBgColor("blue")}/>
        <Btn text="Green" bgColor="green" onClick={()=>setBgColor("green")}/>
        <Btn text="Yellow" bgColor="yellow" textColor="black" onClick={()=>setBgColor("yellow")}/>
        <Btn text="Pink" bgColor="pink" textColor="black" onClick={()=>setBgColor("pink")}/>
        <Btn text="Black" bgColor="black" onClick={()=>setBgColor("black")}/>
        <Btn text="Lavender" bgColor="lavender" textColor="black" onClick={()=>setBgColor("lavender")}/>
      </DivBox>
    </>
  )
}

export default App
