import withLogger from './components/withLogger.jsx'
import StudentList from './components/StudentList.jsx'
import CourseList from './components/CourseList.jsx'
import DataProvider from './components/DataProvider.jsx'

// Exercise 2: Wrap StudentList and CourseList with withLogger HOC
const LoggedStudentList = withLogger(StudentList, 'StudentList')
const LoggedCourseList = withLogger(CourseList, 'CourseList')

// Aligned with backend Student and Course models
const students = [
  { studentId: 101, studentName: 'Ananya Rao', department: 'CSE', marks: 88.5 },
  { studentId: 102, studentName: 'Vikram Nair', department: 'ECE', marks: 82.0 },
]

const courses = [
  { courseId: 10, courseName: 'Java Programming', credits: 4 },
  { courseId: 20, courseName: 'Spring Boot', credits: 3 },
]

function App() {
  return (
    <div className="container">
      <h1>HOC & Render Props (Check Console for Logs)</h1>
      <LoggedStudentList students={students} />
      <LoggedCourseList courses={courses} />

      <DataProvider
        items={['Ananya Rao (CSE)', 'Vikram Nair (ECE)', 'Kiran Das (IT)', 'Meera Iyer (CSE)']}
        render={(filtered) => (
          <ul>
            {filtered.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      />
    </div>
  )
}

export default App
