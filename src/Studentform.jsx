import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const Studentform = ({ addStudent }) => {
const navigate = useNavigate()
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [phone,setPhone] = useState('')
    const [cgpa,setCgpa] = useState('')
    const [field,setField] = useState('')
const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission logic here
  const newUser = {
    id: Date.now(),
    name,
    email,
    phone,
    cgpa,
    field
  }

  addStudent(newUser); 

  setName('')
  setEmail('')
  setPhone('')
  setCgpa('')
  setField('')


  navigate('/student');
  }

  const cardStyle = {
    maxWidth: '400px',
    margin: '20px auto',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
    fontFamily: 'Arial, sans-serif',
    border: '1px solid #ddd'
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    margin: '10px 0',
    borderRadius: '5px',
    border: '1px solid #ccc',
    boxSizing: 'border-box' 
  };

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '10px'
  };
console.log()
  return (
    <div style={cardStyle}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          type="text"
          name="name"
          placeholder="Student Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="email"
          name="email"
          placeholder="Email Address"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />
        <input
          style={inputStyle}
          type="text"
          name="field"
          placeholder="Field"
          value={field}
          onChange={(e)=>setField(e.target.value)}
        />
        <input
          style={inputStyle}
          type="number"
          name="cgpa"
          placeholder="CGPA"
          value={cgpa}
          onChange={(e)=> setCgpa(e.target.value)}
        />
        <button type="submit" style={buttonStyle}>
          Add Student
        </button>
      </form>
    </div>
  );
};

export default Studentform;
