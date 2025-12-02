import "./styles/About.css";

const Testimonials = () => {
  return (
    <div className="about-section testimonials-section" id="testimonials">
      <div className="about-me">
        <h3 className="title">Success Stories</h3>
        <div className="testimonials-container">
          <div className="testimonial">
            <p className="testimonial-quote">
              “Found my niche and made my first ₹10,000 in a month.”
            </p>
            <h5 className="testimonial-author">— Sarah, 22</h5>
          </div>
          <div className="testimonial">
            <p className="testimonial-quote">
              “The mentorship circle changed my perspective on what's possible.”
            </p>
            <h5 className="testimonial-author">— Rahul, 19</h5>
          </div>
          <div className="testimonial">
            <p className="testimonial-quote">
              “Finally a program that focuses on purpose, not just skills.”
            </p>
            <h5 className="testimonial-author">— Ananya, 24</h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
