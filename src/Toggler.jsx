import { useState } from 'react'

//multiple use state can be made

export default function Toggler() {
  const [isHappy, SetIsHappy] = useState(true)
  const [count, setCount] = useState(0)
  const ToggleIs = () => SetIsHappy(!isHappy)
  const CounterFunction = () => setCount(count + 2)

  return (
    <div>
      <button onClick={ToggleIs}>{isHappy ? '😀' : '😂'}</button>
      <p>{count}</p>
      <button onClick={CounterFunction}>+</button>
    </div>
  )
}
