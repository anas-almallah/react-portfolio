import React from 'react';

function ContactUs() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="container"><br /><br />
        <h2 id="contact-heading">Contact Me</h2><br />
        <p>We create innovative web solutions to help businesses grow.</p><br />  
        <div className="row align-items-center">
        <div className="col-md-5">  
          <div className="info-item d-flex align-items-center p-3 mb-3">
            <i className="fa-solid fa-location-dot"></i>
            <div>
              <h4>Address</h4>
              <p>Amman - Jordan</p>
            </div>
          </div>

          <div className="info-item d-flex align-items-center p-3 mb-3">
            <i className="fa-solid fa-phone"></i>
            <div>
              <h4>Call Us</h4>
              <p>
                Phone: <a href="tel:00962777518487">00962 777518487</a>
              </p>
            </div>
          </div>

          <div className="info-item d-flex align-items-center p-3">
            <i className="fa-solid fa-envelope"></i>
            <div>
              <h4>Email Us</h4>
              <p>
                Email: <a href="mailto:anasalmallah5@gmail.com">anasalmallah5@gmail.com</a>
              </p>
            </div>
          </div>
        </div>


          <div className="col-md-7">
            <form aria-label="Contact form">
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" className="form-control" id="name" required aria-required="true" />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" className="form-control" id="email" required aria-required="true" />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea className="form-control" id="message" rows="5" required aria-required="true"></textarea>
              </div>
              <center>
              <button type="submit" className="btn-custom">Send</button>
              </center>
            </form>
          </div>
        </div>
      </div><br /><br />
    </section>
  );
}
export default ContactUs;
