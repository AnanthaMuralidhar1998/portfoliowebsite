import React  from 'react'
import { useNavigate } from 'react-router-dom'

const ProjectButtons = () => {
    const navigate = useNavigate();

    const htmlcssjs = () =>{
        navigate('/projects');
    }

    const reactjs = () =>{
        navigate('/ReactjsProjects');
    }

  return ( 
    <div className='projectnames'> 
        <button onClick={htmlcssjs}> HTML,CSS,JS Projects </button> 
        <button onClick={reactjs}> React js Projects </button> 
    </div> 
  ) 
} 

export default ProjectButtons 