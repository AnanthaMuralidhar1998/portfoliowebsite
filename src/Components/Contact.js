import React, { useState } from 'react';
import {ToastContainer , toast} from 'react-toastify';
import axios from 'axios';

const Contact = () => {
    const [data , setData] = useState({
        name : "",
        email : "",
        message : ""
    })
    const {name , email,message} = data;


    const changeHandler = (e) =>{
        setData({...data,[e.target.name]:e.target.value});
    } 

    const submitHandler = (e) =>{
        e.preventDefault();
        if(!name || !email || !message){ 
            toast.error("Enter the Fields");
        }else{
            axios.post('https://portfoliowebsite-f03e9-default-rtdb.firebaseio.com/contactData.json',data)
            .then(()=> toast.success("Data stored into Database successfully"));
            toast.success("Data has been stored");
            setData({
                name : "",
                email : "",
                message : ""
            })
            
        }
    }

  return (
    <div className="form-container">
      <h2> Feedback </h2> 
      <form className="form" onSubmit={submitHandler}> 
        <div className="form-group">
          <label> Name: </label>
          <input type="text" placeholder="Enter your name" name='name' value={name} onChange={changeHandler} />
        </div>
        <div className="form-group">
          <label> Email: </label>
          <input type="email" placeholder="Enter your email" name='email' value={email} onChange={changeHandler} /> 
        </div>
        <div className="form-group">
          <label> Message: </label>
          <textarea cols="20" rows="5" placeholder="Write your message..." name='message' value={message} onChange={changeHandler}> </textarea> 
        </div>
        <button type="submit" className="submit-btn"> Send Message </button>
      </form>
      <ToastContainer /> 
    </div>
  );
};

export default Contact;