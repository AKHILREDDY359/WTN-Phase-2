import { useState } from 'react'
import StudentEventForm from './components/StudentEventForm.jsx'
import LifecycleClass from './components/LifecycleClass.jsx'
import LifecycleEffect from './components/LifecycleEffect.jsx'

function App() {
  const [showClass, setShowClass] = useState(true)
  const [showEffect, setShowEffect] = useState(true)

  return (
    <div className="container">
      <h1>Student Management — Events, Refs & Lifecycle</h1>
      <StudentEventForm />

      <section className="box">
        <h2>Lifecycle Comparison (Open Browser Console)</h2>
        <button onClick={() => setShowClass(!showClass)}>
          {showClass ? 'Unmount Class' : 'Mount Class'}
        </button>
        <button onClick={() => setShowEffect(!showEffect)}>
          {showEffect ? 'Unmount useEffect' : 'Mount useEffect'}
        </button>
        <div className="row">
          {showClass && <LifecycleClass />}
          {showEffect && <LifecycleEffect />}
        </div>
      </section>
    </div>
  )
}

export default App
