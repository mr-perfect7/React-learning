import React from 'react'

function DivBox({ children, bgColor }) {
  return (
    <div className="w-full h-screen duration-200" style={{ backgroundColor: bgColor }}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-xl bg-amber-200 px-3 py-2 rounded-xl">
          {children}
        </div>
      </div>
    </div>
  )
}

export default DivBox
