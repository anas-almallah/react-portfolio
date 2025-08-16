import React from 'react';

function Education() {
  return (
    <section id="education" aria-labelledby="education-heading">
      <div className="container"><br /><br />
        <h2 id="education-heading">Education</h2><br />
        <p>overview of the academic background, degrees, certifications, and relevant training of the individual or team. It allows visitors to understand the formal qualifications, areas of study, and learning achievements that contribute to their professional capabilities.</p>
        <br />
        <ul className="list-group">
          <li className="list-group-item"><strong>Full-stack Web Development Training Course</strong> <br /><br />Shai for Ai<span>Jul 2025 – Present</span></li><br />
          <li className="list-group-item"><strong>Bootcamp Intensive course in Full Stack Web Development</strong> <br /><br />Coderz for Software and Training<span>Oct 2024 – Jan 2025</span></li><br />
          <li className="list-group-item"><strong>Bachelor’s degree in computer Information Systems</strong><br /><br />Tafila Technical University<span>Oct 2020 – Sep 2024</span></li><br />
        </ul>
      </div><br />
    </section>
  );
}

export default Education;