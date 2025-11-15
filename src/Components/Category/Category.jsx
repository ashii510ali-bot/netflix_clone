import React, { useEffect, useState } from "react";
import "./CategorySection.css";

const CategorySection = ({ title, query, onSelect }) => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      const apiKey = "AIzaSyC4-DUMMY-KEY-EXAMPLE1234XYZ"; 

      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
        query
      )}&maxResults=10&type=video&key=${apiKey}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        setVideos(data.items || []);
      } catch (err) {
        console.error("Error fetching videos:", err);
      }
    };

    fetchVideos();
  }, [query]);

  return (
    <div className="category-section">
      <h2>{title}</h2>
      <div className="category-row">
        {videos.map((video) => (
          <div
            key={video.id.videoId}
            className="video-card"
            onClick={() => onSelect(video.id.videoId)}
          >
            <img
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
            />
            <p>{video.snippet.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
