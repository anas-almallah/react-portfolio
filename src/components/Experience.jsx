import React from 'react';

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading">
      <div className="container"><br /><br />
        <h2 id="experience-heading">Experience</h2><br />
        <p>overview of professional experiences, skills, and achievements. It allows visitors to understand the background, capabilities, and contributions of the individual or team.</p><br />
        <ul className="list-group">
          <li className="list-group-item">
            <strong>Full-Stack Web Developer Trainee</strong> <br /><br />
            Shai for AI<span>Jul 2025 – Present</span>
          </li><br />
          <li className="list-group-item">
            <strong>Full-Stack Web Development Bootcamp Participant</strong> <br /><br />
            Coderz for Software and Training<span>Oct 2024 – Jan 2025</span>
          </li>
        </ul>
      </div><br /><br />
    </section>
  );
}

export default Experience;