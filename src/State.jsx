//use state

import { useState } from 'react'

export default function State() {
  const [num, setnum] = useState(1)

  const ChangeNum = () => {
    setnum(num + 1)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={ChangeNum}>Click</button>
    </div>
  )
}
