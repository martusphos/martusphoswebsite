import { MdArrowOutward } from "react-icons/md";
import "./styles/Contact.css";
import { config } from "../config";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [state, handleSubmit] = useForm("mdkqzkgr");

  useEffect(() => {
    const contactTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
        end: "bottom center",
        toggleActions: "play none none none",
      },
    });

    // Animate title from bottom
    contactTimeline.fromTo(
      ".contact-section h3",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }
    );

    // Animate contact boxes with stagger from bottom
    contactTimeline.fromTo(
      ".contact-box",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.4"
    );

    // Clean up
    return () => {
      contactTimeline.kill();
    };
  }, []);

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Join the Light</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Newsletter</h4>
            <p>Get weekly clarity prompts.</p>
            {state.succeeded ? (
              <p className="success-message">Thanks for joining!</p>
            ) : (
              <form onSubmit={handleSubmit} className="newsletter-form">
                <div className="form-group">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Your email"
                    className="newsletter-input"
                    required
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="validation-error"
                  />
                </div>
                <div className="form-group">
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Your message (optional)"
                    className="newsletter-textarea"
                    rows={3}
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="validation-error"
                  />
                </div>
                <button
                  type="submit"
                  className="newsletter-btn"
                  disabled={state.submitting}
                >
                  Submit
                </button>
              </form>
            )}
          </div>
          <div className="contact-box">
            <h4>Community</h4>
            <p>Active WhatsApp groups, peer challenges, and weekly live Q&A.</p>
            <a
              href={config.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="community-link"
            >
              Join WhatsApp Channel
            </a>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href={config.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              WhatsApp <MdArrowOutward />
            </a>
            <a
              href={config.contact.youtube}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              YouTube <MdArrowOutward />
            </a>
            <a
              href={config.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
            <div className="footer-tagline">
              <h5>Martus Phos — Light of Purpose</h5>
              <p className="footer-copy">© {new Date().getFullYear()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
