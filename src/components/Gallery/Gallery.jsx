import "./Gallery.css";
import galleryData from "./galleryData";

function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery-header">
        <div>
          <span>OUR GALLERY</span>

          <h2>Coffee Moments</h2>
        </div>

        <button>View Gallery</button>
      </div>

      <div className="gallery-grid">
        {galleryData.map((item) => (
          <div className="gallery-card" key={item.id}>
            <img src={item.image} alt={`Gallery ${item.id}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
