import { FaStar } from "react-icons/fa";

function MenuCard({ item }) {
  return (
    <div className="menu-card">

      <img src={item.image} alt={item.name} />

      <div className="menu-content">

        <h3>{item.name}</h3>

        <div className="price-rating">

          <span>₹{item.price}</span>

          <div className="stars">
            {[...Array(item.rating)].map((_, index) => (
              <FaStar key={index} />
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}

export default MenuCard;