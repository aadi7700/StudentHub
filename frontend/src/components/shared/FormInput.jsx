import React from 'react';

const FormInput = ({ label, value, onChange, placeholder, type = "text" }) => (
  <div>
    <label>{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required
    />
  </div>
);

export default FormInput;
