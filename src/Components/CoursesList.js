import React from 'react';
import { useNavigate } from 'react-router-dom';

const CoursesList = () => {
  const courses = [
    { title: 'Web Development', description: 'HTML, CSS, JavaScript, React.js' },
    {title: "Backend", description: "Node js , Express js"},
    {title: "Database", description: "Firebase, mysql" },
    { title: 'MS Office', description: 'Word, Excel, PowerPoint' },
    { title: 'WordPress website (Divi Theme)', description: 'Build beautiful websites using Divi Theme without coding' },
    { title: 'Frontend Tools', description: 'Bootstrap, Tailwind, Git, GitHub' },
    {title: 'Without Coding', description: "Data Analytics (Excel)"},
    {title:'Advanced Topics', description: "Excel (Create Forms)"},
    {title: 'Advaned Topics', description: "Word(ID CARDS , Forms)"},
    {title: 'Java', description: "Core Java"},
    {title: 'python', description: "Python Basics"}
  ];

  const navigate = useNavigate();
  const navigates = useNavigate();

  const submitForm = () =>{ 
    navigate('/form'); 
  } 

  const notes = () =>{
    navigates('/notes');
  } 
  

  return ( 
    <div className="courses-container"> 
      {courses.map((course, index) => ( 
        <div className="course-card" key={index}> 
          <div className="card-header">{course.title}</div> 
          <div className="card-body">{course.description}</div>  
          <button className="enroll-btn" onClick={submitForm}> Enroll Now </button>  
          <button className="enroll-btn" onClick={notes}> Notes </button>  
        </div> 
      ))} 
    </div> 
  ); 
}; 

export default CoursesList; 