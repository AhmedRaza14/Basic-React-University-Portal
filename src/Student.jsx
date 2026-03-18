import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Student = ({ students }) => {
  const [value, setValue] = useState(0);
  const [showCard, setShowCard] = useState(false);
  const navigate = useNavigate();

  // --- Inline Styles ---
  const tableStyle = {
    width: '90%',
    margin: '40px auto',
    borderCollapse: 'collapse', // Removes double borders
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#fff',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  };

  const thStyle = {
    backgroundColor: '#f4f4f4',
    color: '#333',
    fontWeight: 'bold',
    padding: '12px',
    borderBottom: '2px solid #ddd',
    textAlign: 'center'
  };

  const tdStyle = {
    padding: '12px',
    borderBottom: '1px solid #eee',
    color: '#555'
  };

  const viewBtnStyle = {
    padding: '6px 12px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  };

  const addBtnStyle = {
    display: 'block',
    margin: '20px auto',
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  };

  return (
    <div>
      <div style={{ overflowX: 'auto' }}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Explore</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                <td style={tdStyle}>{s.name}</td>
                <td style={tdStyle}>{s.email}</td>
                <td style={tdStyle}>{s.phone}</td>
                <td style={tdStyle}>
                  <button 
                    style={viewBtnStyle} 
                    onClick={() => { setValue(index); setShowCard(true); }}
                  >
                    View More
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button style={addBtnStyle} onClick={() => navigate("/Studentform")}>
        + Add New Student
      </button>

      {/* Detail Modal Overlay */}
      {showCard && students.length > 0 && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10
        }}>
          <div style={{
            width: '350px', backgroundColor: 'white', padding: '25px', borderRadius: '15px',
            textAlign: 'center', boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
          }}>
            <button 
              onClick={() => setShowCard(false)} 
              style={{ float: 'right', border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer' }}
            >
              ×
            </button>
            <h2 style={{ color: '#007bff' }}>{students[value].name}</h2>
            <hr style={{ border: '0.5px solid #eee' }} />
            <p><strong>Email:</strong> {students[value].email}</p>
            <p><strong>Phone:</strong> {students[value].phone}</p>
            <p><strong>Subject:</strong> {students[value].subject}</p>
            <p><strong>Marks:</strong> {students[value].marks}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Student;