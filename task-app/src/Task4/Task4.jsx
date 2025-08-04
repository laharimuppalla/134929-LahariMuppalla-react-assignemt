import React, { useState } from 'react'

export default function Task4() {
 const [formData, setFormData] = useState({
    username: '',
    password: '',
    age: '',
    state: 'TG',
    gender: '',
    accepted: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.accepted) {
      alert('Please accept the terms and conditions.');
      return;
    }
    console.log('Form Submitted:', formData);
    alert('Registration Successful!');
  };

  return (
    <div style={{ width: '400px', margin: 'auto', marginTop: '50px' }}>
      <h2>User Registration Form</h2>
      <form onSubmit={handleSubmit}>
        {/* Username */}
        <div>
          <label>Username:</label><br />
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label>Password:</label><br />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Age */}
        <div>
          <label>Age:</label><br />
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        {/* State Dropdown */}
        <div>
          <label>State:</label><br />
          <select name="state" value={formData.state} onChange={handleChange}>
            <option value="TG">Telangana (TG)</option>
            <option value="AP">Andhra Pradesh (AP)</option>
            <option value="TN">Tamil Nadu (TN)</option>
          </select>
        </div>

        {/* Gender Radio */}
        <div>
          <label>Gender:</label><br />
          <input
            type="radio"
            name="gender"
            value="M"
            checked={formData.gender === 'M'}
            onChange={handleChange}
          /> Male
          <input
            type="radio"
            name="gender"
            value="F"
            checked={formData.gender === 'F'}
            onChange={handleChange}
            style={{ marginLeft: '10px' }}
          /> Female
        </div>

        {/* Contract Checkbox */}
        <div>
          <input
            type="checkbox"
            name="accepted"
            checked={formData.accepted}
            onChange={handleChange}
          />
          <label> I accept the terms and conditions</label>
        </div>

        {/* Submit */}
        <div style={{ marginTop: '10px' }}>
          <button type="submit">Register</button>
        </div>
      </form>
    </div>
  );
}
