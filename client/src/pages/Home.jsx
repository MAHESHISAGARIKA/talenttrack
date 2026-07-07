import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main className="home">
      <section className="hero">
        <div>
          <p className="tagline">Internship Recruitment Platform</p>

          <h1>
            Manage internships, applicants, and hiring workflows in one place.
          </h1>

          <p className="hero-text">
            TalentTrack helps students apply for internships and helps companies
            manage applicants, shortlist candidates, and track recruitment
            progress.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-btn">
              Get Started
            </Link>
            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <h3>Platform Features</h3>
          <ul>
            <li>Student, Company and Admin roles</li>
            <li>JWT authentication</li>
            <li>Internship application tracking</li>
            <li>Role-based dashboards</li>
            <li>MongoDB backend API</li>
          </ul>
        </div>
      </section>
    </main>
  );
};

export default Home;