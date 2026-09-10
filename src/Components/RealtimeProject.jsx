import React from "react";

const projects = [
  {
    id: 1,
    title: "ventures",
    description:
      "It is a construction related website (static) using react js",
    technologies: ["React", "JavaScript", "CSS"],
    liveLink: "http://ventures1998.web.app/",
  },
  {
    id: 2,
    title: "portfoliowebsite",
    description:"Build using React.js, deployed on firebase. showcases personal skills and projects.",
    technologies: ["React", "JavaScript", "CSS"],
    liveLink: "https://portfoliowebsite999.web.app/",
  },
  {
    id: 3,
    title: "Receips",
    description:
      "A Receips search and display app using React.js and API",
    technologies: ["React", "API", "JavaScript", "CSS"],
    liveLink: "https://recipes-c2c39.web.app/",
  },
  {
    id: 4,
    title: "loansapp",
    description:
      "To app for the loans i created the website for sri varahi groups using react.js and google sheet to store the data",
    technologies: ["React", "JavaScript", "CSS"],
    liveLink: "https://loansapp0801.web.app/",
  },
  {
    id: 5,
    title: "institutewebsite",
    description:
      "this is for institute website for the students data using react.js and store the data in firebase",
    technologies: ["React", "JavaScript", "CSS"],
    liveLink: "https://institutewebsite1998.web.app/",
  },
  {
    id: 6,
    title: "foodwebsite",
    description:
      "Responsive static website showcasing food products. Build using React.js",
    technologies: ["React", "JavaScript", "CSS","API"],
    liveLink: "https://food-website-b53c7.web.app/",
  },
];

function RealtimeProject() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <p className="projects-subtitle">MY WORK</p>
          <h2>Projects</h2>
          <p className="projects-intro">
            Here are some of the projects I have worked on using modern
            web technologies.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>

              <div className="project-number">
                0{project.id}
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="technology-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-button"
                  >
                    Live Demo ↗
                  </a>

                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default RealtimeProject;