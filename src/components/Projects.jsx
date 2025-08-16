import React from 'react';
import Asl from '../Images/ASL_banner_lvl2.jpg';
import fast from '../Images/Ecomerce.jpg';
function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="container"><br /><br />
        <h2 id="projects-heading">Projects</h2><br />
        <p>Discover my personal projects showcasing my skills in web development, UI/UX design, and API integration. Each project demonstrates practical solutions, creativity, and technical expertise applied to real-world challenges.</p><br />
        <div className="row">
            <div className="col-md-4 d-flex">
              <div className="card p-3 mb-4 flex-fill">
                <iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7301321231792852992?compact=1" height="220px" width="100%" frameborder="0" allowfullscreen="" title="منشور مضمن"></iframe><br />
                <h4>Socia Plus </h4>
                <p>Socia Plus enables creating, approving, and sharing events with HTML, CSS, JS, ASP.NET, and SQL Server.</p>
                <a href="https://github.com/anas-almallah/Social-Plus" className="btn-custom">View Project</a>
              </div>
            </div>
            <div className="col-md-4 d-flex">
              <div className="card p-3 mb-4 flex-fill">
                <img src={Asl} alt="" /><br />
                <h4>Signs Without Limits</h4>
                <p>ML model detects sign language from camera and converts words to sign videos using HTML, CSS, JS, Python, Django.</p>
                <a href="https://github.com/anas-almallah/Social-Plus" className="btn-custom">View Project</a>
              </div>
            </div>
            <div className="col-md-4 d-flex">
              <div className="card p-3 mb-4 flex-fill">
                <img src={fast} alt="" /><br />
                <h4>Fastkart</h4>
                <p>E-commerce platform for online shopping with product listings, cart, and secure checkout using modern web tech.</p>
                <a href="https://github.com/anas-almallah/Social-Plus" className="btn-custom">View Project</a>
              </div>
            </div>
        </div>
      </div><br /><br />
    </section>
  );
}
export default Projects;