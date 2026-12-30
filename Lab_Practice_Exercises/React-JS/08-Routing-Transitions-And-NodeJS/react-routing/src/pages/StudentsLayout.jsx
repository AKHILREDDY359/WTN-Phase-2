import { Outlet } from 'react-router-dom'

function StudentsLayout() {
  return (
    <section className="box">
      <h2>Students Section (Nested Route Layout)</h2>
      <Outlet />
    </section>
  )
}

export default StudentsLayout
