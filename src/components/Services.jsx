import React from 'react';

function Services() {
  return (
    <section id="services" aria-labelledby="services-heading">
      <br /><br />
      <div className="container">
        <h2 id="services-heading">Services</h2><br />
          <p>
            I provide a variety of professional services designed to bring your digital ideas to life.  
            From crafting responsive websites to designing intuitive user interfaces, my goal is to deliver high-quality solutions that meet your needs and exceed expectations.
          </p><br />
        <div className="row">
            <div className="col-md-4 d-flex">
              <div className="card p-3 mb-4" id="Web-Development">
                <h3>Web Development</h3><br />
                <p>    
                  I am a passionate and creative Web Developer, skilled in building modern, responsive, and user-friendly websites.  
                  My work combines clean code, innovative design, and seamless functionality to bring ideas to life and deliver an exceptional user experience.</p>
              </div>
            </div>
            <div className="col-md-4 d-flex">
              <div className="card p-3 mb-4" id="Ui-Ux">
                <h3>Ui/Ux Design</h3><br />
                <p>
                    I specialize in crafting intuitive and engaging user interfaces that provide seamless experiences.  
                    By combining creativity, usability principles, and attention to detail, I turn complex ideas into designs that delight users and enhance interaction.
                </p>
              </div>
            </div>
            <div className="col-md-4 d-flex">
              <div className="card p-3 mb-4" id="API-Integration">
                <h3>API Integration</h3><br />
                <p>
                  My approach to design blends creativity with functionality, ensuring every interface is visually appealing and easy to use.  
                  I focus on understanding user needs and crafting experiences that are both engaging and intuitive, turning concepts into impactful digital solutions.
                </p>             
                 </div>
            </div>
        </div>
      </div><br />
    </section>
  );
}

export default Services;