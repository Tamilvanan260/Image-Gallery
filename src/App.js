import React from 'react';
import ImageCard from './components/ImageCard';
import './App.css';

// Parent Component
function App() {
  // Array of image objects storing image details
  // (Adding a new object here will automatically display a new card on the screen!)
  const images = [
    {
      id: 1,
      imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
      title: 'Mountain Peak',
      description: 'A breathtaking view of snow-covered mountain peaks during clear blue skies.'
    },
    {
      id: 2,
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      title: 'Tropical Beach',
      description: 'Relaxing turquoise ocean waves gently touching the white sandy shore.'
    },
    {
      id: 3,
      imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
      title: 'Deep Green Forest',
      description: 'Sunlight filtering through tall pine trees in a tranquil misty forest.'
    },
    {
      id: 4,
      imageUrl: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=600&q=80',
      title: 'Golden Sunset',
      description: 'Warm golden rays coloring the evening clouds over calm coastal waters.'
    },
    {
      id: 5,
      imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80',
      title: 'Desert Dunes',
      description: 'Endless rolling red sand dunes shaped smoothly by the desert wind.'
    },
    {
      id: 6,
      imageUrl: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=600&q=80',
      title: 'Northern Lights',
      description: 'Vibrant green Aurora Borealis dancing across a starry night sky.'
    },
    {
      id: 7,
      imageUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80',
      title: 'Majestic Waterfall',
      description: 'A powerful waterfall cascading down rocky cliffs surrounded by lush greenery.'
    },
    {
      id: 8,
      imageUrl: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=600&q=80',
      title: 'Autumn Pathway',
      description: 'A scenic park walkway covered in vibrant golden and orange autumn leaves.'
    },
    {
      id: 9,
      imageUrl: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=600&q=80',
      title: 'Winter Wonderland',
      description: 'A serene snow-covered landscape with frosty trees glistening in winter.'
    },
    {
      id: 10,
      imageUrl: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=600&q=80',
      title: 'City Skyline',
      description: 'Glittering skyscrapers and city lights reflecting beautifully on calm waters.'
    },
    {
      id: 11,
      imageUrl: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80',
      title: 'Lavender Fields',
      description: 'Fragrant purple lavender blossoms stretching toward a scenic summer horizon.'
    },
    {
      id: 12,
      imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      title: 'Serene Blue Lake',
      description: 'Crystal-clear alpine lake surrounded by towering mountains and tranquil nature.'
    }
  ];

  return (
    // React Fragment wraps our elements without adding extra div to the DOM
    
      <div className="container">
        {/* Header Section */}
        <header className="header">
          <h1>Dynamic Image Gallery</h1>
          <p>A simple and responsive photo collection built with React</p>
        </header>

        {/* Gallery Grid Section */}
        <div className="gallery-grid">
          {
            images.map((image) => (
            // Passing data to child component using props
            <ImageCard
              key={image.id}
              imageUrl={image.imageUrl}
              title={image.title}
              description={image.description}
            />
          ))}
        </div>
      </div>
   
  );
}

export default App;
