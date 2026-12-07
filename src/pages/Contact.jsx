
import { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageCircle,
    Clock,
    Headphones,
    CheckCircle
} from "lucide-react";

import Navbar from "../components/Navbar";
import "./Contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setSuccess("");
        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            setError("Please fill in all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(formData.email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // Frontend demonstration only.
        // Connect a backend or email service to deliver messages.

        setSuccess(
            "Thank you for contacting us! Your form has been submitted successfully."
        );

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <>
            <Navbar />

            <main className="contact-page">

                {/* HERO SECTION */}
                <section className="contact-hero">
                    <div className="contact-hero-content">
                        <span className="contact-tag">
                            CONTACT US
                        </span>

                        <h1>
                            We're Here to
                            <br />
                            <span>Help You.</span>
                        </h1>

                        <p>
                            Have a question, suggestion or need assistance
                            with a lost or found item? We'd love to hear
                            from you. Send us a message and let us know
                            how we can help.
                        </p>
                    </div>

                    <div className="contact-hero-visual">
                        <div className="contact-visual-circle">
                            <MessageCircle
                                size={100}
                                strokeWidth={1.4}
                            />
                        </div>

                        <div className="contact-floating-card">
                            <Headphones size={20} />
                            <span>We're listening</span>
                        </div>
                    </div>
                </section>

                {/* CONTACT CONTENT */}
                <section className="contact-container">

                    <div className="contact-info">
                        <div className="contact-section-heading">
                            <span>GET IN TOUCH</span>
                            <h2>Let's Talk</h2>
                            <p>
                                Choose a way to reach us or send us a
                                message using the form.
                            </p>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-info-icon">
                                <Mail size={23} />
                            </div>

                            <div>
                                <h3>Email Support</h3>
                                <p>
                                    For questions and general assistance
                                </p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-info-icon">
                                <Phone size={23} />
                            </div>

                            <div>
                                <h3>Phone Support</h3>
                                <p>
                                    Contact the relevant item reporter
                                    after an approved claim.
                                </p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-info-icon">
                                <MapPin size={23} />
                            </div>

                            <div>
                                <h3>Our Platform</h3>
                                <p>
                                    A community-focused Lost & Found
                                    platform.
                                </p>
                            </div>
                        </div>

                        <div className="contact-note">
                            <Clock size={20} />
                            <div>
                                <h4>Need help with an item?</h4>
                                <p>
                                    Browse reported items or submit a
                                    claim if you recognize your belongings.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CONTACT FORM */}
                    <div className="contact-form-card">
                        <div className="contact-form-heading">
                            <span>SEND A MESSAGE</span>
                            <h2>Get in Touch With Us</h2>
                            <p>
                                Fill out the form below with your details.
                            </p>
                        </div>

                        {success && (
                            <div className="contact-success">
                                <CheckCircle size={19} />
                                <p>{success}</p>
                            </div>
                        )}

                        {error && (
                            <div className="contact-error">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="contact-form-group">
                                <label htmlFor="contact-name">
                                    Full Name
                                </label>

                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="contact-email">
                                    Email Address
                                </label>

                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="contact-subject">
                                    Subject
                                </label>

                                <input
                                    id="contact-subject"
                                    type="text"
                                    name="subject"
                                    placeholder="What is your message about?"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="contact-message">
                                    Your Message
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="5"
                                    placeholder="Write your message here..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="contact-submit-button"
                            >
                                Send Message
                                <Send size={17} />
                            </button>
                        </form>
                    </div>

                </section>

                {/* BOTTOM CTA */}
                <section className="contact-bottom">
                    <h2>Looking for a Lost Item?</h2>

                    <p>
                        Don't wait. Browse the available reports and
                        see if your belongings have been found.
                    </p>

                    <a href="/browse" className="contact-browse-button">
                        Browse Items
                    </a>
                </section>

            </main>
        </>
    );
}

export default Contact;
