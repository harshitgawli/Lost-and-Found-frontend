
import { Link } from "react-router-dom";
import {
  Search,
  FilePlus,
  ShieldCheck,
  Handshake,
  Users,
  Heart,
  Target,
  ArrowRight,
  CheckCircle
} from "lucide-react";

import Navbar from "../components/Navbar";
import "./About.css";

function About() {
  const steps = [
    {
      icon: <FilePlus size={27} />,
      number: "01",
      title: "Report an Item",
      description:
        "Report something you have lost or found by adding its details, location and an image."
    },
    {
      icon: <Search size={27} />,
      number: "02",
      title: "Find Your Item",
      description:
        "Browse reported items and search using names, categories and other available details."
    },
    {
      icon: <ShieldCheck size={27} />,
      number: "03",
      title: "Submit a Claim",
      description:
        "If you recognize your belongings, submit a claim with details that help establish ownership."
    },
    {
      icon: <Handshake size={27} />,
      number: "04",
      title: "Get It Back",
      description:
        "Once the reporter approves your claim, coordinate with them to collect your belongings."
    }
  ];

  const features = [
    {
      icon: <Search size={25} />,
      title: "Easy Item Discovery",
      description:
        "Browse and search lost and found reports in one convenient place."
    },
    {
      icon: <ShieldCheck size={25} />,
      title: "Ownership Verification",
      description:
        "A claim review process helps reporters assess whether an item belongs to the claimant."
    },
    {
      icon: <Users size={25} />,
      title: "Community Driven",
      description:
        "Connect people who have lost belongings with people who have found them."
    },
    {
      icon: <CheckCircle size={25} />,
      title: "Return Tracking",
      description:
        "Keep track of successfully returned items separately from active reports."
    }
  ];

  return (
    <>
      <Navbar />

      <main className="about-page">

        {/* HERO SECTION */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span className="about-tag">
              ABOUT LOST & FOUND
            </span>

            <h1>
              Lost Something?
              <br />
              <span>Let's Help You Find It.</span>
            </h1>

            <p>
              A simple platform that brings people together to report,
              discover and recover lost belongings. Because every lost
              item deserves a chance to find its way home.
            </p>

            <div className="about-hero-buttons">
              <Link to="/browse" className="about-primary-button">
                Explore Items <ArrowRight size={18} />
              </Link>

              <Link to="/report" className="about-secondary-button">
                Report an Item
              </Link>
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="about-visual-circle">
              <Search size={105} strokeWidth={1.4} />
            </div>

            <div className="about-floating-card about-floating-top">
              <CheckCircle size={19} />
              <span>Find what matters</span>
            </div>

            <div className="about-floating-card about-floating-bottom">
              <Heart size={19} />
              <span>Help someone today</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="about-intro">
          <div className="about-section-heading">
            <span>WHO WE ARE</span>
            <h2>Making Lost & Found Simple</h2>
          </div>

          <p>
            Lost & Found is a platform designed to make reporting and
            recovering misplaced belongings easier. Sometimes a wallet,
            book, phone or other personal belonging gets lost in a busy
            college environment. Finding the right person to contact
            can be difficult.

            Our platform provides one place where users can report lost
            and found items, browse existing reports and submit claims
            when they recognize their belongings.
          </p>
        </section>

        {/* HOW IT WORKS */}
        <section className="about-process">
          <div className="about-section-heading">
            <span>HOW IT WORKS</span>
            <h2>Four Simple Steps</h2>
            <p>
              From reporting an item to getting it back, the process is simple.
            </p>
          </div>

          <div className="about-steps-grid">
            {steps.map((step) => (
              <div className="about-step-card" key={step.number}>
                <div className="about-step-top">
                  <div className="about-step-icon">
                    {step.icon}
                  </div>
                  <span>{step.number}</span>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="about-features">
          <div className="about-section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Designed to Make a Difference</h2>
          </div>

          <div className="about-features-grid">
            {features.map((feature, index) => (
              <div className="about-feature-card" key={index}>
                <div className="about-feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MISSION */}
        <section className="about-mission">
          <div className="about-mission-icon">
            <Heart size={34} />
          </div>

          <span>OUR MISSION</span>

          <h2>
            Small Acts of Help.
            <br />
            Big Moments of Relief.
          </h2>

          <p>
            We believe that helping someone recover a lost belonging
            can make a real difference. Our goal is to build a helpful
            community where people can support each other through a
            simple and accessible platform.
          </p>

          <Link to="/contact" className="about-mission-button">
            Get in Touch <ArrowRight size={18} />
          </Link>
        </section>

      </main>
    </>
  );
}

export default About;
