import { useState } from 'react'

// Exercise 3: Render Props component
function DataProvider({ items, render }) {
  const [filterText, setFilterText] = useState('')

  const filtered = items.filter((item) =>
    item.toLowerCase().includes(filterText.toLowerCase())
  )

  return (
    <section className="box">
      <h2>Exercise 3: Render Props Example</h2>
      <input
        type="text"
        placeholder="Filter items..."
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
      />
      {render(filtered)}
    </section>
  )
}

export default DataProvider
