import { Link } from "react-router-dom";
import "../styles/contact.css";

export default function Contact() {
    return (
        <div className="sarva-contact">
            <header className="sarva-contact__heading">
                <div>
                    <p className="sarva-contact__eyebrow">Get in touch</p>
                    <h1>Contact SARVA</h1>
                </div>
                <p className="sarva-contact__intro">Questions, feedback or collaboration opportunities? Connect with our team.</p>
            </header>

            <div className="sarva-contact__options">
                <section className="sarva-contact__card" aria-labelledby="contact-feedback-title">
                    <div className="sarva-contact__cardTop">
                        <div className="sarva-contact__icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M13 10a2 2 0 0 1-2 2H6l-4 4V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2z" />
                                <path d="M17 9h2a2 2 0 0 1 2 2v10l-4-4h-5a2 2 0 0 1-2-2" />
                            </svg>
                        </div>
                        <span className="sarva-contact__cardIndex" aria-hidden="true">01 / FEEDBACK</span>
                    </div>
                    <h2 id="contact-feedback-title">Issues &amp; feedback</h2>
                    <p>Report technical issues, ask questions or suggest improvements to the SARVA platform.</p>
                    <div className="sarva-contact__details">
                        <p className="sarva-contact__hint">
                            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                                <circle cx="10" cy="10" r="7.5" /><path d="M10 9v4m0-7h.01" />
                            </svg>
                            Sign in or register to submit a report.
                        </p>
                        <Link className="sarva-contact__action" to="/testing">
                            Open issues &amp; feedback <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </section>

                <section className="sarva-contact__card" aria-labelledby="contact-email-title">
                    <div className="sarva-contact__cardTop">
                        <div className="sarva-contact__icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4.5 7 7.5 6 7.5-6" />
                            </svg>
                        </div>
                        <span className="sarva-contact__cardIndex" aria-hidden="true">02 / ENQUIRIES</span>
                    </div>
                    <h2 id="contact-email-title">Email SARVA</h2>
                    <p>Contact our team for general enquiries, research partnerships and collaboration opportunities.</p>
                    <div className="sarva-contact__details">
                        <p className="sarva-contact__hint">Data Science Team</p>
                        <a className="sarva-contact__email" href="mailto:datascience@saeon.nrf.ac.za">
                            <span>datascience@saeon.nrf.ac.za</span><span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </section>
            </div>
        </div>
    );
}
