import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="container">
      <h1>About Us</h1>
      <p className="subtitle">Learn more about our project and mission</p>
      
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          We are committed to building modern, efficient web applications using the latest technologies.
          Our focus is on creating seamless user experiences with clean code and best practices.
        </p>
      </section>

      <section className="about-section">
        <h2>Technology Stack</h2>
        <ul className="tech-list">
          <li><strong>Frontend:</strong> React 19 with React Router 7</li>
          <li><strong>Build Tool:</strong> Vite for fast development and optimized production builds</li>
          <li><strong>Styling:</strong> Modern CSS with responsive design</li>
          <li><strong>Code Quality:</strong> ESLint for code standards</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>Why Choose Us?</h2>
        <div className="reasons-grid">
          <div className="reason-card">
            <h3>✨ Quality</h3>
            <p>We maintain high code quality standards and best practices.</p>
          </div>
          <div className="reason-card">
            <h3>⚡ Performance</h3>
            <p>Optimized for speed with minimal load times and smooth interactions.</p>
          </div>
          <div className="reason-card">
            <h3>🔧 Scalability</h3>
            <p>Built to scale and grow with your needs over time.</p>
          </div>
        </div>
      </section>

      <nav className="button-group">
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </nav>
    </div>
  );
}