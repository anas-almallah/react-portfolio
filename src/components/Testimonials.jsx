import React from 'react';
import Michael from '../Images/mech.jpg'
import Jhon from '../Images/Jhon.jpg'
import Sophia from '../Images/sho.jpg'
function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container"><br /><br />
        <h2 id="testimonials-heading">Testimonials</h2><br />
        <p>Hear from those who have experienced our services firsthand.</p><br />
        <div className="row">
            <div className="col-md-6">
              <div className="card p-3 mb-4 d-flex">
                <div id="face-name">
                    <img src={Michael} alt="Michael Turner"/> 
                    <strong>Michael Turner</strong>           
                </div><br />
                <p>My experience with the support team was outstanding! I faced an issue integrating with the API, and it was resolved quickly and professionally. The explanations were clear, and the support was always available when needed.</p>
                <p>⭐⭐⭐⭐⭐</p>
              </div>
            </div>                   
            <div className="col-md-6">
              <div className="card p-3 mb-4 d-flex">
                <div id="face-name">
                    <img src={Jhon} alt="Jhon Michael"/> 
                    <strong>Jhon Michael</strong>           
                </div><br />
                <p>The web application they developed for us exceeded expectations! It’s fast, secure, and packed with custom features that have greatly improved our business operations.</p>
                <p>⭐⭐⭐⭐⭐</p>
              </div>
            </div>     
            <div className="col-md-6">
              <div className="card p-3 mb-4 d-flex">
                <div id="face-name">
                    <img src={Sophia} alt="Sophia Bennett"/> 
                    <strong>Sophia Bennett</strong>
                </div><br />
                <p>The user interface was intuitive and easy to navigate. The clean design and smooth experience made working on the platform both enjoyable and efficient.</p>
                <p>⭐⭐⭐⭐</p>
              </div>
            </div>      
        </div>
      </div><br /><br />
    </section>
  );
}

export default Testimonials;