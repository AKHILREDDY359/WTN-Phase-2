import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <section className="box">
      <h2>Exercise 2: Counter App</h2>
      <p className="count">{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </section>
  )
}

export default Counter
