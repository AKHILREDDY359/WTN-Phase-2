function CourseList({ courses }) {
  return (
    <section className="box">
      <h2>Course List (Wrapped with withLogger)</h2>
      <ul>
        {courses.map((c) => (
          <li key={c.courseId}>
            {c.courseId} — {c.courseName} ({c.credits} credits)
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CourseList
