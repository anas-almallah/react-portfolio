import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Services from './components/Services';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import ContactUs from './components/ContactUs';
import '../src/App.css';
function App() {
  return (
    <Router>
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container">
            <Link className="navbar-brand" to="/">Anas Almallah</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/services">Services</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/skills">Skills</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/education">Education</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/experience">Experience</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/projects">Projects</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/testimonials">Testimonials</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </main>
      <footer className="text-white text-center py-3 d-block  gap-3">
        <div className="d-flex justify-content-center gap-3 mt-2">
            <a href="https://github.com/anas-almallah"><i class="fa-brands fa-github"></i></a>
            <a href="https://www.linkedin.com/in/anas-al-mallah-735925267/"><i class="fa-brands fa-linkedin"></i></a>
            <a href="mailto:anasalmallah5@gmail.com"><i class="fa-solid fa-envelope"></i></a>
        </div>
        <center>
        <hr />
        </center>
        <p>&copy; 2025 Anas Almallah. All rights reserved.</p>
      </footer>
    </Router>
  );
}

export default App;