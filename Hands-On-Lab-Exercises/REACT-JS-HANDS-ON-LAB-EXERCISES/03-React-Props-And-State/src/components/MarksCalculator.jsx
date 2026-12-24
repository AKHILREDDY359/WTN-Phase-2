import { useState } from 'react'

function MarksCalculator() {
  const [java, setJava] = useState('')
  const [spring, setSpring] = useState('')
  const [react, setReact] = useState('')

  const total = Number(java || 0) + Number(spring || 0) + Number(react || 0)
  const average = total / 3
  const hasInput = java !== '' || spring !== '' || react !== ''
  const result = average >= 40 ? 'Pass' : 'Fail'

  return (
    <section className="box">
      <h2>Exercise 3: Marks Calculator</h2>
      <div className="inputs">
        <input
          type="number"
          placeholder="Java marks"
          value={java}
          onChange={(e) => setJava(e.target.value)}
        />
        <input
          type="number"
          placeholder="Spring Boot marks"
          value={spring}
          onChange={(e) => setSpring(e.target.value)}
        />
        <input
          type="number"
          placeholder="React marks"
          value={react}
          onChange={(e) => setReact(e.target.value)}
        />
      </div>
      {hasInput && (
        <div>
          <p><strong>Total:</strong> {total}</p>
          <p><strong>Average:</strong> {average.toFixed(2)}</p>
          <p><strong>Result:</strong> {result}</p>
        </div>
      )}
    </section>
  )
}

export default MarksCalculator
