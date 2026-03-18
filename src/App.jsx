import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Blog from './Blog'
import About from './About'
import Contactus from './Contactus'
import Home from './Home'
import Student from './Student'
import Navbar from './Navbar'
import Studentform from './Studentform'

import './App.css'

function App() {
 const [students, setStudents] = useState([
  {
    "id": 2,
    "name": "Sara Khan",
    "email": "sara.k@example.com",
    "phone": "03219876543",
    "cgpa": 3.45,
    "field": "Physics"
  },
  {
    "id": 3,
    "name": "Zain Ahmed",
    "email": "zain.dev@example.com",
    "phone": "03001231234",
    "cgpa": 2.78,
    "field": "Computer Science"
  },
  {
    "id": 4,
    "name": "Maryam Noor",
    "email": "m.noor@example.com",
    "phone": "03455556677",
    "marks": 3.88,
    "field": "Bio-Technology"
  },
  {
    "id": 5,
    "name": "Bilal Sheikh",
    "email": "bilal.s@example.com",
    "phone": "03334445556",
    "cgpa": 2.65,
    "field": "Chemical Engineering"
  },
  {
    "id": 6,
    "name": "Dua Fatima",
    "email": "dua.f@example.com",
    "phone": "03117778899",
    "marks": 2.95,
    "field": "English Linguistic"
  }
 ])
 console.log(students)
  const addStudent = (student) => {
    setStudents((prev) => [...prev, student])
  }
  return (
    <div>
       <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contactus" element={<Contactus />} />
        <Route path="/student" element={<Student students={students}/>} />
        <Route path="/studentform" element={<Studentform students={students} addStudent={addStudent}/>} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </div>

    </div>
  )
}

export default App
