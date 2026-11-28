// Child Component: Reusable Image Card
// It receives imageUrl, title, and description via "props"
function ImageCard(props) {
  return (
    // React.Fragment helps group elements without adding extra HTML tags to the DOM
    
      <div className="card">
        <img 
          src={props.imageUrl} 
          alt={props.title} 
          className="card-image" 
        />
        <div className="card-info">
          <h3 className="card-title">{props.title}</h3>
          <p className="card-description">{props.description}</p>
        </div>
      </div>
    
  );
}

export default ImageCard;
