import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { FaTimesCircle } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

const Form = () => {
  const [data, setData] = useState({ 
    firstname: "",
    lastname: "",
    email: "",
    phonenumber: "",
    coursename: ""
  });

  const { firstname, lastname, email, phonenumber, coursename } = data;
  const navigate = useNavigate();

  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (!firstname || !lastname || !email || !phonenumber || !coursename) {
      toast.error("Enter all Fields");
    } else {
      toast.success("Form is submitted");
      setData({
        firstname: "",
        lastname: "",
        email: "",
        phonenumber: "",
        coursename: ""
      });
    }
  };

  const back = () => {
    navigate('/courses');
  };

  return (
    <div className='form-container'>
      <h1>Form</h1>
      <FaTimesCircle className='wrongIcon' onClick={back} />
      <form onSubmit={submitHandler} className='form'>
        <div className='form-group'>
          <label>Firstname:</label>
          <input type='text' name='firstname' value={firstname} onChange={changeHandler} />
        </div>

        <div className='form-group'>
          <label>Lastname:</label>
          <input type='text' name='lastname' value={lastname} onChange={changeHandler} />
        </div>

        <div className='form-group'>
          <label>Email id:</label>
          <input type='email' name='email' value={email} onChange={changeHandler} />
        </div>

        <div className='form-group'>
          <label>Phone Number:</label>
          <input type='number' name='phonenumber' value={phonenumber} onChange={changeHandler} />
        </div>

        <div className='form-group'>
          <label>Course Name:</label>
          <input type='text' name='coursename'value={coursename} onChange={changeHandler} />
        </div>

        <button type='submit' className='submit-btn'>
          Submit
        </button>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Form; 