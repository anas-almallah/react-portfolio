import React from 'react';
function Skills() {
  const skills = [
    { name: 'Html', level: 100 },
    { name: 'Css', level: 95 },
    { name: 'JavaScript', level: 85 },
    { name: 'Bootstrap', level: 80 },
    { name: 'React', level: 70 },
    { name: 'C#', level: 88},
    { name: 'ASP.NET', level: 90},
    { name: 'SQL Server', level: 85 },
    { name: 'PHP', level: 65 },
  ];
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="container"><br /><br />
        <h2 id="skills-heading">Skills</h2><br />
        <p>Showcasing skills and expertise, rated on a scale of 0–100 for a clear view of strengths.</p><br />
        {skills.map((skill, index) => (
          <div key={index} className="mb-4">
            <label>{skill.name}</label>
            <div className="progress">
              <div
                className="progress-bar" id="skills-counter"
                role="progressbar"
                style={{ width: `${skill.level}%` }}
                aria-valuenow={skill.level}
                aria-valuemin="0" 
                aria-valuemax="100"
              >
                {skill.level}%
              </div>
            </div>
          </div>
        ))}
      </div><br />
    </section>
  );
}
export default Skills;