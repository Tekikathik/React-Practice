import React from 'react'
import { useState } from 'react'

export default function Usestate() {
const [count,setcount]=useState(0)
  return (
    <div>
        <button onClick={change}></button>
        
      
    </div>
  )
}
