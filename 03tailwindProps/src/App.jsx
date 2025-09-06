import { useState } from 'react'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    userName : "sasank",
    password : "1234"
  }
  let newArray = [1,2,3]
  return (
    <>
     <h1 className='bg-green-700 text-zinc-950 rounded-2xl p-1 mb-1'>Tailwind test</h1>
     <Card name="Sasank" desc="O my god"/>
     <Card />
    </>
  )
}

export default App
