import React from 'react'
import 'react-toastify/dist/ReactToastify.css';
import { FaTimesCircle } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Projects = () => { 
    const technology = "HTML , CSS , JAVASCRIPT";
    const projects = [
        { project1: "BackgroundColorChange" },
        { project1: "Calculator" },
        { project1: "Change Data to dynamic"},
        { project1: "Date & Time"},
        { project1: "Download File"},
        { project1: "Form Validation"},
        { project1: "Guess Random Number"},
        { project1: "Operators"},
        { project1: "Password visible & Hide"},
        { project1: "Prompt"},
        { project1: "QrCode Generator"},
        { project1: "Random password Generator"},
        { project1: "Timer"},
        { project1: "Todo-List"} 
    ];

    const navigate = useNavigate();
    
    const back = () => {
        navigate('/projectbuttons');
    };
    
    return (
        <div className='projects1'> 
            <h1> Projects </h1> 
            <FaTimesCircle className='wrongIcon' onClick={back} /> 
            <h1 style={{color: "red"}}> HTML , CSS , JAVASCRIPT PROJECTS </h1> 
            <div className='allprojects'> 
            <div className='projects'>
                {projects.map((e, index) => (
                    <div key={index} className='boxes'> 
                        <h2>{e.project1}</h2>
                        <p>{technology}</p>
                        <button> View Project </button> 
                    </div>
                ))}
            </div>
            </div>
        </div>
    )
}

export default Projects;