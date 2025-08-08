import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import aboutBg from './assets/about-bg.jpg';
import profileImg from './assets/profile.jpg';
import card1 from './assets/card1.jpg';
import card2 from './assets/card2.jpg';
import card3 from './assets/card3.jpg';
import { FaAndroid, FaReact, FaJava } from 'react-icons/fa';
import { SiFlutter, SiDart, SiKotlin } from 'react-icons/si';
import React, { useState } from 'react';

// Bootstrap Icons CDN
const bootstrapIcons = document.createElement('link');
bootstrapIcons.rel = 'stylesheet';
bootstrapIcons.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css';
document.head.appendChild(bootstrapIcons);

// Add smooth scrolling CSS
const smoothScrollCSS = document.createElement('style');
smoothScrollCSS.textContent = `
  html {
    scroll-behavior: smooth;
  }
  
  .project-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  
  .project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;
  }
  
  .skill-item {
    transition: background-color 0.3s ease;
  }
  
  .skill-item:hover {
    background-color: #f8f9fa !important;
  }
  
  .contact-form .form-control:focus {
    border-color: #0d6efd;
    box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
  }
`;
document.head.appendChild(smoothScrollCSS);

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg shadow" style={{ background: 'linear-gradient(90deg, #232526 0%, #414345 100%)', minHeight: '70px' }}>
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center gap-2" href="#home" style={{ color: '#fff', fontSize: '1.4rem' }}>
          <img src={profileImg} alt="Logo" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }} />
          Soyab Ali
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="#home" style={{ color: '#fff' }}>Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about" style={{ color: '#fff' }}>About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#projects" style={{ color: '#fff' }}>Projects</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#skills" style={{ color: '#fff' }}>Skills</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact" style={{ color: '#fff' }}>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="text-white text-center py-4 mt-5" style={{ background: 'linear-gradient(90deg, #232526 0%, #414345 100%)' }}>
      <div className="container">
        <div className="mb-3">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4"><i className="bi bi-github"></i></a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4"><i className="bi bi-linkedin"></i></a>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4"><i className="bi bi-twitter"></i></a>
        </div>
        <div>
          <small>&copy; {new Date().getFullYear()} Soyab Ali. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="container-fluid p-0">
      <div className="jumbotron jumbotron-fluid bg-primary text-white text-center mb-0" style={{ borderRadius: 0 }}>
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-md-10">
              <h1 className="display-4">Welcome to My Portfolio!</h1>
              <p className="lead">Hi, I'm Soyab Ali, a passionate developer eager to build impactful web experiences. Explore my work and get to know more about me!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="about-section position-relative" style={{ background: `url(${aboutBg}) center/cover no-repeat`, minHeight: '60vh' }}>
      <div className="about-overlay position-absolute top-0 start-0 w-100 h-100" style={{ background: 'rgba(0,0,0,0.5)', zIndex: 1 }}></div>
      <div className="container py-5 position-relative" style={{ zIndex: 2 }}>
        <div className="row justify-content-center">
          <div className="col-lg-10 col-md-12">
            <div className="card shadow-lg border-0" style={{ borderRadius: '1.5rem', background: 'rgba(255,255,255,0.95)' }}>
              <div className="card-body p-4">
                <h2 className="card-title text-center mb-4" style={{ color: '#0d6efd' }}>About Me</h2>
                <div className="row align-items-center">
                  <div className="col-lg-4 col-md-5 text-center mb-4 mb-md-0">
                    <img src={profileImg} alt="Profile" className="rounded-circle shadow" style={{ width: '150px', height: '150px', objectFit: 'cover', border: '5px solid #0d6efd' }} />
                  </div>
                  <div className="col-lg-8 col-md-7">
                    <h4 className="text-primary">Soyab Ali</h4>
                    <p className="text-muted mb-3">Full Stack Developer</p>
                    <p className="card-text">
                      I am a passionate and dedicated developer with experience in modern web technologies. 
                      I love creating user-friendly applications and solving complex problems through clean, 
                      efficient code. My journey in software development has equipped me with skills in 
                      React, JavaScript, and various other technologies.
                    </p>
                    <div className="mt-3">
                      <h6 className="text-primary">Skills & Experience:</h6>
                      <ul className="list-unstyled">
                        <li>• Flutter App Developer</li>
                        <li>• Android Native</li>
                        <li>• ReactJS</li>
                        <li>• Dart</li>
                        <li>• Java</li>
                        <li>• Kotlin</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">My Projects</h2>
      <div className="row">
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="card h-100 shadow-lg project-card border-0" style={{ borderRadius: '1.25rem', background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)' }}>
            <img src={card1} className="card-img-top" alt="E-Commerce Platform" style={{ borderTopLeftRadius: '1.25rem', borderTopRightRadius: '1.25rem', height: '180px', objectFit: 'cover' }} />
            <div className="card-body">
              <h5 className="card-title text-primary">E-Commerce Platform</h5>
              <p className="card-text">
                A full-stack e-commerce application built with React and Node.js. Features include user authentication, 
                product catalog, shopping cart, and payment integration.
              </p>
              <a href="#" className="btn btn-outline-primary">View Project</a>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="card h-100 shadow-lg project-card border-0" style={{ borderRadius: '1.25rem', background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)' }}>
            <img src={card2} className="card-img-top" alt="Task Management App" style={{ borderTopLeftRadius: '1.25rem', borderTopRightRadius: '1.25rem', height: '180px', objectFit: 'cover' }} />
            <div className="card-body">
              <h5 className="card-title text-primary">Task Management App</h5>
              <p className="card-text">
                A React-based task management application with drag-and-drop functionality, real-time updates, 
                and team collaboration features.
              </p>
              <a href="#" className="btn btn-outline-primary">View Project</a>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="card h-100 shadow-lg project-card border-0" style={{ borderRadius: '1.25rem', background: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' }}>
            <img src={card3} className="card-img-top" alt="Weather Dashboard" style={{ borderTopLeftRadius: '1.25rem', borderTopRightRadius: '1.25rem', height: '180px', objectFit: 'cover' }} />
            <div className="card-body">
              <h5 className="card-title text-primary">Weather Dashboard</h5>
              <p className="card-text">
                A responsive weather application that displays current weather conditions and forecasts 
                using external APIs and modern UI components.
              </p>
              <a href="#" className="btn btn-outline-primary">View Project</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Skills() {
  const skills = [
    {
      icon: <SiFlutter size={40} color="#02569B" />, title: 'Flutter App Developer', desc: 'Cross-platform mobile apps with expressive UIs.'
    },
    {
      icon: <FaAndroid size={40} color="#3DDC84" />, title: 'Android Native', desc: 'Native Android apps using Java & Kotlin.'
    },
    {
      icon: <FaReact size={40} color="#61DAFB" />, title: 'ReactJS', desc: 'Modern web apps with reusable components.'
    },
    {
      icon: <SiDart size={40} color="#0175C2" />, title: 'Dart', desc: 'Robust, scalable code for Flutter and beyond.'
    },
    {
      icon: <FaJava size={40} color="#E76F00" />, title: 'Java', desc: 'Enterprise-grade backend and Android development.'
    },
    {
      icon: <SiKotlin size={40} color="#7F52FF" />, title: 'Kotlin', desc: 'Modern, concise language for Android and more.'
    },
  ];
  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">Skills & Technologies</h2>
      <div className="row g-4 justify-content-center">
        {skills.map((skill, idx) => (
          <div className="col-lg-4 col-md-6 col-sm-10" key={idx}>
            <div className="card text-center shadow-lg border-0 h-100" style={{ borderRadius: '1.25rem', background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ef 100%)' }}>
              <div className="card-body d-flex flex-column align-items-center justify-content-center py-4">
                <div className="mb-3">{skill.icon}</div>
                <h5 className="card-title mb-2" style={{ color: '#0d6efd' }}>{skill.title}</h5>
                <p className="card-text text-muted">{skill.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', message: '' });
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '', success: false });

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email.';
    if (!form.mobile.trim()) errs.mobile = 'Mobile is required.';
    else if (!/^\d{10}$/.test(form.mobile)) errs.mobile = 'Enter a valid 10-digit mobile number.';
    if (!form.message.trim()) errs.message = 'Message is required.';
    return errs;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setModalContent({ title: 'Validation Error', message: 'Please fix the errors in the form.', success: false });
      setShowModal(true);
      return;
    }
    setModalContent({ title: 'Thank You!', message: 'Your message has been sent successfully.', success: true });
    setShowModal(true);
    setForm({ name: '', email: '', mobile: '', message: '' });
    setErrors({});
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">Get In Touch</h2>
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <div className="card shadow-lg border-0" style={{ borderRadius: '1.5rem', background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ef 100%)', border: '2px solid #e0e0e0' }}>
            <div className="card-body p-5">
              <form onSubmit={handleSubmit} autoComplete="off">
                {[{ label: 'Name', name: 'name', type: 'text', placeholder: 'Enter your name' },
                  { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter your email' },
                  { label: 'Mobile', name: 'mobile', type: 'tel', placeholder: 'Enter your mobile number' },
                  { label: 'Message', name: 'message', type: 'textarea', placeholder: 'Enter your message' }].map((field, idx) => (
                  <div className="row align-items-center mb-4" key={field.name}>
                    <div className="col-4 text-end pe-0">
                      <label htmlFor={field.name} className="form-label fw-semibold mb-0" style={{ color: '#0d6efd', marginRight: '12px', minWidth: '80px' }}>{field.label}</label>
                    </div>
                    <div className="col-8 ps-0">
                      {field.type === 'textarea' ? (
                        <textarea
                          className={`form-control${errors[field.name] ? ' is-invalid' : ''}`}
                          id={field.name}
                          name={field.name}
                          rows="3"
                          placeholder={field.placeholder}
                          value={form[field.name]}
                          onChange={handleChange}
                        />
                      ) : (
                        <input
                          type={field.type}
                          className={`form-control${errors[field.name] ? ' is-invalid' : ''}`}
                          id={field.name}
                          name={field.name}
                          placeholder={field.placeholder}
                          value={form[field.name]}
                          onChange={handleChange}
                        />
                      )}
                      {errors[field.name] && <div className="invalid-feedback text-start">{errors[field.name]}</div>}
                    </div>
                  </div>
                ))}
                <div className="d-flex justify-content-end">
                  <button type="submit" className="btn btn-gradient px-4 py-2 fw-bold" style={{ background: 'linear-gradient(90deg, #0d6efd 0%, #6a11cb 100%)', color: '#fff', border: 'none', borderRadius: '2rem', boxShadow: '0 4px 16px rgba(13,110,253,0.15)' }}>
                    <i className="bi bi-send me-2"></i>Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Modal Dialog */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className={`modal-content ${modalContent.success ? 'border-success' : 'border-danger'}`} style={{ borderRadius: '1.25rem' }}>
              <div className={`modal-header ${modalContent.success ? 'bg-success text-white' : 'bg-danger text-white'}`} style={{ borderTopLeftRadius: '1.25rem', borderTopRightRadius: '1.25rem' }}>
                <h5 className="modal-title">{modalContent.title}</h5>
                <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body text-center">
                <p>{modalContent.message}</p>
              </div>
              <div className="modal-footer justify-content-center">
                <button type="button" className={`btn ${modalContent.success ? 'btn-success' : 'btn-danger'}`} onClick={() => setShowModal(false)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ paddingTop: '70px' }}>
        <section id="home"><Home /></section>
        <section id="about"><About /></section>
        <section id="projects"><Projects /></section>
        <section id="skills"><Skills /></section>
        <section id="contact"><Contact /></section>
      </div>
      <Footer />
    </div>
  );
}

export default App;
