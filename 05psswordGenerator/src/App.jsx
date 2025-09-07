import { useState,useCallback,useEffect,useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [spcialAllowed,setSpecialAllowed] = useState(false);
  const [password,setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(numberAllowed){
      str+="0123456789"
    }
    if(spcialAllowed){
      str+="!@#$%^&*()?/~[]{}"
    }
    for(let i=1;i<=length;i++){
      let randomNumberIndex = Math.floor(Math.random()*str.length+1)
      pass += str.charAt(randomNumberIndex);
    }

    setPassword(pass)

  },[length,numberAllowed,spcialAllowed,setPassword])

  //text copy to clipboard
  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select();
    // passwordRef.current?.setSelectionRange(0,3);
    window.navigator.clipboard.writeText(password)
  },[password])

  //useEffect
  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllowed,passwordGenerator])

   return (
    <>
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8  bg-gray-800'>
      <h1 className='text-white text-center my-3'>Password generator</h1>
     
    <div className='flex shadow rounded-lg overflow-hidden mb-4'>
      <input 
        type="text" 
        value={password}
        className='outline-none w-full py-2  px-3 bg-white text-black'
        placeholder='Password'
        readOnly
        ref={passwordRef}
      />
      <button 
      onClick={copyPasswordToClipboard}
      className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
      >Copy</button>
    </div>
    <div className='flex text-sm gap-x-2'>
      <div className='flex items-centre'>
        <input 
          type="range"
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e)=>{setLength(e.target.value)}}
        />
        <label htmlFor="">Length:{length}</label>
      </div>
      <div className='flex items-center gap-x-1'>
        <input 
            type="checkbox"  
            defaultChecked = {numberAllowed}
            id='numberInput'
            onChange={()=>{
              setNumberAllowed((prev)=>!prev);
            }}
        />
         <label>Numbers</label>     
      </div>
      <input 
            type="checkbox"  
            id='spcialCharInput'
            onChange={()=>{
              setSpecialAllowed((prev)=>!prev);
            }}
        />
         <label htmlFor="">Special Characters</label>
    </div>
  </div>
  </>
  )
}
export default App
