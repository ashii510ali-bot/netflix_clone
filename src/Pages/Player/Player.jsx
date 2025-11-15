import React, { useEffect, useState } from 'react';
import './Player.css';

const Player = ({ movie, onBack }) => {
  const [videoKey, setVideoKey] = useState(null);
  const API_KEY = 'aebe8e0b93b86a6830f75b51056cf8b4';

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}&language=en-US`)
      .then(res => res.json())
      .then(data => {
        const trailer = data.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');
        if (trailer) setVideoKey(trailer.key);
      })
      .catch(err => console.error(err));
  }, [movie]);

  return (
    <div className="player-page">
      <button className="back-btn" onClick={onBack}>← Back</button>
      {videoKey ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
          title="Movie Trailer"
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
        ></iframe>
      ) : (
        <p className="no-trailer">Trailer not available.</p>
      )}
    </div>
  );
};

export default Player;
