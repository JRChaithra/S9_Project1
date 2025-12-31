import React from 'react'

function Master() {
  return (
    <div style={{
      maxWidth: '400px',
      margin: '50px auto',
      padding: '30px',
      backgroundColor: '#fff',
      borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '30px'
      }}>REGISTRATION FORM</h1>
      
      <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="name" style={{ fontWeight: 'bold', color: '#555', fontSize: '16px' }}>Name:</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required 
            style={{
              padding: '12px',
              border: '2px solid #ddd',
              borderRadius: '6px',
              fontSize: '16px'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="email" style={{ fontWeight: 'bold', color: '#555', fontSize: '16px' }}>Email:</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            required 
            style={{
              padding: '12px',
              border: '2px solid #ddd',
              borderRadius: '6px',
              fontSize: '16px'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="password" style={{ fontWeight: 'bold', color: '#555', fontSize: '16px' }}>Password:</label>
          <input 
            type="password" 
            id="password" 
            name="password" 
            required 
            style={{
              padding: '12px',
              border: '2px solid #ddd',
              borderRadius: '6px',
              fontSize: '16px'
            }}
          />
        </div>
        
        <input 
          type="submit" 
          value="Register" 
          style={{
            padding: '14px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        />
      </form>
    </div>
  )
}

export default Master