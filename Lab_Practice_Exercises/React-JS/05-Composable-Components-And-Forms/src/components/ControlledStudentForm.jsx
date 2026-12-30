import { useState } from 'react'
import FormInput from './FormInput.jsx'

function ControlledStudentForm({ onSubmitted }) {
  const [form, setForm] = useState({
    studentName: '',
    rollNumber: '',
    email: '',
    department: 'CSE',
    gender: '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const errs = {}
    if (!form.studentName.trim()) {
      errs.studentName = 'Student name is required'
    }
    if (!form.rollNumber.trim()) {
      errs.rollNumber = 'Roll number is required'
    } else if (!/^[A-Za-z0-9]{4,12}$/.test(form.rollNumber.trim())) {
      errs.rollNumber = 'Roll number must be 4-12 letters or digits'
    }
    if (!form.email.trim()) {
      errs.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Enter a valid email address'
    }
    if (!form.department) {
      errs.department = 'Department is required'
    }
    if (!form.gender) {
      errs.gender = 'Please select gender'
    }
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      onSubmitted(form)
    }
  }

  return (
    <section className="box">
      <h2>Exercises 1, 2 & 4: Controlled Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <FormInput
          label="Student Name"
          name="studentName"
          value={form.studentName}
          onChange={handleChange}
          error={errors.studentName}
          placeholder="e.g., Ananya Rao"
        />
        <FormInput
          label="Roll Number"
          name="rollNumber"
          value={form.rollNumber}
          onChange={handleChange}
          error={errors.rollNumber}
          placeholder="e.g., CS202601"
        />
        <FormInput
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="e.g., ananya@example.edu"
        />
        <div className="field">
          <label>Department</label>
          <select name="department" value={form.department} onChange={handleChange}>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="MECH">MECH</option>
          </select>
          {errors.department && <span className="error">{errors.department}</span>}
        </div>
        <div className="field">
          <label>Gender</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={form.gender === 'Female'}
                onChange={handleChange}
              /> Female
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={form.gender === 'Male'}
                onChange={handleChange}
              /> Male
            </label>
          </div>
          {errors.gender && <span className="error">{errors.gender}</span>}
        </div>
        <button type="submit">Register Student</button>
      </form>
    </section>
  )
}

export default ControlledStudentForm
