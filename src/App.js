import React from 'react'
import './App.css';
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom';
import Intro from './Components/Intro';
import CoursesList from './Components/CoursesList';
import BackToHomePage from './Components/BackToHomePage';
import Contact from './Components/Contact';
import Form from './Components/Form';
import Projects from './Components/Projects';
import ProjectButtons from './Components/ProjectButtons';
import ReactjsProjects from './Components/ReactjsProjects';
import RealtimeProject from './Components/RealtimeProject';

const App = () => { 
  return (
    <div>
        <Router>
          <BackToHomePage /> 
          <Routes> 
            <Route path='/' element={<Intro />} /> 
            <Route path='/courses' element={<CoursesList />} /> 
            <Route path='/contact' element={<Contact />} /> 
            <Route path='/form' element={<Form />} /> 
            <Route path='/projects' element={<Projects />} /> 
            <Route path='/projectbuttons' element={<ProjectButtons />} /> 
            <Route path='/reactjsprojects' element={<ReactjsProjects />} /> 
            <Route path='/realtimeprojects' element={<RealtimeProject />} /> 
            <Route path='*' element={<h1> Page not found </h1>} /> 
          </Routes>
        </Router>
    </div>
  )
}

export default App 