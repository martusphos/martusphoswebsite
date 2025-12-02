import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Find your light.</h2>
            <h1>
              BUILD YOUR
              <br />
              <span>PURPOSE</span>
            </h1>
          </div>
          <div className="landing-info">
            <p className="landing-description">
              A step-by-step path for young people to discover passion, learn
              marketable skills, and earn doing what they love.
            </p>
            <div className="landing-cta-container">
              <a
                href={config.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Join Community
              </a>
              <a href="#work" className="btn-secondary">
                Explore Programs
              </a>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
