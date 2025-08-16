import React from 'react';
import Anas from '../Images/Anas.jpg';
function Home() {
  return (
    <section className="hero" role="banner">
      <div className="container">
        <div className="row">
            <div className="col-md-6">
              <div className="p-3 mb-4" id="hom">
                <p><span>Hi, I’m <span id="text-my">Anas Al-Mallah</span></span><br /><br /> Full-Stack Developer specializing in modern web application development using technologies like HTML, CSS, JavaScript, React, and PHP. I have hands-on experience in building dynamic and responsive applications, focusing on delivering exceptional user experiences and clean, maintainable code. I am always eager to enhance my skills and stay updated with the latest technologies in software development.</p>
                <br />
                <a href="contact" className="btn-custom" aria-label="Contact me">Contact </a>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3 mb-4">
                <img src={Anas}  alt="" id="my-im"/>
              </div>
            </div>
        </div>
      </div>
      <br /><br />
    </section>
  );
}
export default Home;