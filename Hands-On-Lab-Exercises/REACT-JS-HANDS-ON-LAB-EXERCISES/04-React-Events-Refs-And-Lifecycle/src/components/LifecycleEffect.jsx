import { useEffect, useState } from 'react'

function LifecycleEffect() {
  const [count, setCount] = useState(0)

  // Equivalent to componentDidMount & componentWillUnmount
  useEffect(() => {
    console.log('useEffect: Mounted')
    return () => {
      console.log('useEffect: Unmounted (cleanup)')
    }
  }, [])

  // Equivalent to componentDidUpdate (runs when count changes)
  useEffect(() => {
    if (count > 0) {
      console.log('useEffect: Updated — count =', count)
    }
  }, [count])

  return (
    <div className="sub-box">
      <h3>Exercise 4: useEffect Equivalent</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Update Count</button>
    </div>
  )
}

export default LifecycleEffect
