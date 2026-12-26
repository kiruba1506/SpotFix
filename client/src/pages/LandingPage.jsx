
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  CheckCircle,
  Wrench,
  Building2,
  Users
} from "lucide-react";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="landing-navbar">
        <div className="landing-logo">
          <Wrench size={25} />
          <span>SpotFix</span>
        </div>

        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <button
            className="landing-login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing-hero">
        <div className="hero-content">
          <span className="hero-tag">
            CAMPUS ISSUE MANAGEMENT PLATFORM
          </span>

          <h1>
            Make Your Campus
            <span> Better, Together.</span>
          </h1>

          <p>
            Report campus problems, track their progress, and
            help create a safer, cleaner, and better learning
            environment for everyone.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/register")}
            >
              Report an Issue <ArrowRight size={18} />
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/login")}
            >
              Explore Dashboard
            </button>
          </div>

          <div className="hero-benefits">
            <span><CheckCircle size={16} /> Easy Reporting</span>
            <span><CheckCircle size={16} /> Real-time Tracking</span>
            <span><CheckCircle size={16} /> Transparent Updates</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-main-card">
            <div className="hero-card-header">
              <div>
                <span className="hero-small-label">CAMPUS OVERVIEW</span>
                <h3>Issue Management</h3>
              </div>
              <div className="hero-card-icon">
                <Building2 size={25} />
              </div>
            </div>

            <div className="hero-stat">
              <div className="hero-stat-icon blue">
                <ClipboardList size={22} />
              </div>
              <div>
                <strong>Report Issues</strong>
                <p>Submit campus problems easily</p>
              </div>
            </div>

            <div className="hero-stat">
              <div className="hero-stat-icon green">
                <ShieldCheck size={22} />
              </div>
              <div>
                <strong>Track Progress</strong>
                <p>Stay updated on every report</p>
              </div>
            </div>

            <div className="hero-stat">
              <div className="hero-stat-icon purple">
                <BarChart3 size={22} />
              </div>
              <div>
                <strong>Monitor Solutions</strong>
                <p>Manage issues efficiently</p>
              </div>
            </div>

            <div className="hero-card-footer">
              <Users size={17} />
              <span>Students and administrators working together</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="landing-features" id="features">
        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Everything Your Campus Needs</h2>
          <p>
            A simple and organized way to manage campus
            maintenance and infrastructure issues.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon blue">
              <ClipboardList size={25} />
            </div>
            <h3>Easy Issue Reporting</h3>
            <p>
              Students can quickly report classroom,
              laboratory, and campus maintenance problems.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon green">
              <ShieldCheck size={25} />
            </div>
            <h3>Track Issue Status</h3>
            <p>
              Follow every reported issue from submission
              to resolution with status updates.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon purple">
              <BarChart3 size={25} />
            </div>
            <h3>Admin Dashboard</h3>
            <p>
              Administrators can manage reports, assign
              departments, and monitor issue analytics.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="landing-how" id="how-it-works">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Three Simple Steps</h2>
          <p>Making campus issue management easier for everyone.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <h3>Report</h3>
            <p>Students submit campus issues through SpotFix.</p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <h3>Manage</h3>
            <p>Administrators review issues and assign departments.</p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <h3>Resolve</h3>
            <p>Track progress until the reported issue is resolved.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="landing-cta">
        <h2>Let's Build a Better Campus Together.</h2>
        <p>
          Start reporting and managing campus issues with SpotFix.
        </p>
        <button
          className="cta-btn"
          onClick={() => navigate("/register")}
        >
          Get Started <ArrowRight size={18} />
        </button>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-logo">
          <Wrench size={21} />
          <span>SpotFix</span>
        </div>
        <p>Campus Issue Reporting and Management Platform</p>
        <span>© 2026 SpotFix. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default LandingPage;
