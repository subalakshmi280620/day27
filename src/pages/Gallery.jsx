import "./Gallery.css";
const Gallery = () => {
  return (
    <div>
      <h2>🖼 Image Gallery</h2>
      <img src="src/assets/elephant.jpg" className="image" alt="elephant"/>
      <img src="src/assets/flower.jpg" className="image" alt="flower"/>
    </div>
  );
};
export default Gallery;
