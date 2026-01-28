import React from 'react'
import { useState } from 'react'
import { createAlert } from '../../api'
import './AlertForm.css'

const AlertForm = () => {
    const [form, setForm] = useState({
        country: "",
        city:"",
        visaType:"Tourist",
    });
    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        await createAlert(form);
        setForm({country: "", city:"", visaType:"Tourist"})
       alert("Alert created successfully");
    }
  return (
    <div className='input-form'>
        <form className='input-form' onSubmit={handleSubmit} style={{marginBottom:'20px'}}>
        <input name='country' value={form.country} placeholder='Country' onChange={handleChange} required/>
        <input name='city' value={form.city} placeholder='City' onChange={handleChange} required/>
        <select name='visaType' value={form.visaType} onChange={handleChange}>
            <option>Tourist</option>
            <option>Business</option>
            <option>Student</option>
        </select>
        <button type='submit'>Create Alert</button>
    </form>
    </div>
  )
}

export default AlertForm