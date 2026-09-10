import React from 'react'
import { useNavigate } from 'react-router-dom'
import DownloadResume from './DownloadResume';

const Intro = () => {
    const navigate = useNavigate();

    const handleViewCourses = () =>{
        navigate('/courses');
    }

    const contact = () =>{
        navigate('/contact');
    }

    const projects = () =>{
        navigate('ProjectButtons'); 
    }

    const realtimeprojects = () =>{
        navigate('/realtimeprojects');
    }
    return (
    <div className='Header'> 
        <div className='head'> 
             <DownloadResume /> 
            <h1> Hi , I am Anantha Muralidhar </h1> 
            <p> web developer & technical trainer </p>
            <p> I specialize in teaching web development (Full-Stack) , Ms-office , and Wordpress (Divi Theme) </p> 
            <button onClick={handleViewCourses}> courses </button>
            <button onClick={contact}> Contact Us </button> 
            <div>
                <button onClick={projects}> Projects </button>
                <button onClick={realtimeprojects}> real time projects </button> 
            </div>
        </div> 
    </div> 
  ) 
}

export default Intro 