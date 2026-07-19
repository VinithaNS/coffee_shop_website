import { FaStar } from "react-icons/fa";

import "./Testimonials.css";
import testimonialData from "./testimonialData";

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonial-title">
        <span>TESTIMONIALS</span>

        <h2>What Our Customers Say</h2>
      </div>

      <div className="testimonial-container">
        {testimonialData.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <h5>{item.role}</h5>

            <div className="stars">
              {[...Array(item.rating)].map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>

            <p>"{item.review}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
