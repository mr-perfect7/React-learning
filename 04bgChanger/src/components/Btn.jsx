import React from 'react'

function Btn({bgColor,text,textColor="white",onClick}) {
  
  return (
    <button
      onClick={onClick}
      className='outline-none px-4 py-1 rounded-full text-white shadow-lg '
      style={{backgroundColor:bgColor,color:textColor}}
    >{text}
    </button>
  )
}
export default Btn