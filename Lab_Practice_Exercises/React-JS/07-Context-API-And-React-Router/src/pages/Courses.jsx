const courses = [
  { courseId: 10, courseName: 'Java Programming', credits: 4 },
  { courseId: 20, courseName: 'Spring Boot', credits: 3 },
  { courseId: 30, courseName: 'React JS', credits: 3 },
]

function Courses() {
  return (
    <section className="box">
      <h2>Courses</h2>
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

export default Courses
