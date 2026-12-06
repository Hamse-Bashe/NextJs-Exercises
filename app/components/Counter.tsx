"use client"

import React, { useState } from 'react'

const Counter = () => {

    const [count,setCount] = useState(0)

  return (
    <div>
        <h1>Count: {count}</h1>
        <button className='bg-amber-700 rounded-xl p-2 text-white' onClick={()=> setCount(count + 1)}>Increase</button>
    </div>
  )
}

export default Counter