import React, { useEffect, useRef, useState } from 'react';
import './TitleCards.css';

const TitleCards = ({ title, category, onSelectMovie }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const API_KEY = 'aebe8e0b93b86a6830f75b51056cf8b4'; 
  const BASE_URL = 'https://api.themoviedb.org/3';

  const touchStartX = useRef(null);
  const touchCurrentX = useRef(null);

  const handleWheel = (event) => {
    const container = cardsRef.current;
    if (!container) return;

    const dx = event.deltaX;
    const dy = event.deltaY;

    if (Math.abs(dx) > Math.abs(dy)) {
      event.preventDefault();
      container.scrollLeft += dx;
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchCurrentX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (!cardsRef.current || touchStartX.current === null) return;
    touchCurrentX.current = e.touches[0].clientX;
    const diff = touchStartX.current - touchCurrentX.current;
    if (Math.abs(diff) > 5) {
      e.preventDefault();
      cardsRef.current.scrollLeft += diff;
      touchStartX.current = touchCurrentX.current;
    }
  };

  const handleTouchEnd = () => {
    touchStartX.current = null;
    touchCurrentX.current = null;
  };

  useEffect(() => {
    const storageKey = `movies_${category || "now_playing"}`;
    const savedData = localStorage.getItem(storageKey);

    if (savedData) {
      try {
        setApiData(JSON.parse(savedData));
        return;
      } catch (err) {
        console.warn("Error parsing localStorage data:", err);
      }
    }

    const endpoint = category || "now_playing";
    const url = `${BASE_URL}/movie/${endpoint}?api_key=${API_KEY}&language=en-US&page=1`;

    fetch(url)
      .then((res) => res.json())
      .then((res) => {
        if (res && res.results) {
          setApiData(res.results);
          localStorage.setItem(storageKey, JSON.stringify(res.results));
        }
      })
      .catch((err) => console.error("Fetch error:", err));

    const container = cardsRef.current;
    if (!container) return;

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, { passive: false });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd);

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [category]);

  return (
    <div className="titlecards">
      <h2>{title || "Popular Movies"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.length > 0 ? (
          apiData.map((card) =>
            card.backdrop_path ? (
              <div
                className="card"
                key={card.id}
                onClick={() => onSelectMovie(card)}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
                  alt={card.original_title || card.title}
                />
                <p>{card.original_title || card.title}</p>
              </div>
            ) : null
          )
        ) : (
          <p className="loading">Loading movies...</p>
        )}
      </div>
    </div>
  );
};

export default TitleCards;
