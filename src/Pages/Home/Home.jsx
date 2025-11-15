import React, { useState } from 'react';
import './Home.css';
import Navbar from '../../Components/Navbar/Navbar';
import movie_bnn from '../../assets/movie_bnn.jpg';
import logo from '../../assets/logo.jpg';
import play_button from '../../assets/play_button.jpg';
import info_button from '../../assets/info_button.jpg';
import TitleCards from '../../Components/TitleCards/TitleCards';
import Footer from "../../Components/Footer/Footer";
import Player from '../Player/Player';
import demoVideo from '../../assets/play_video.mp4';

const Home = ({ onLogout }) => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const [showInfo, setShowInfo] = useState(false); 

  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
  };

  const handleBack = () => {
    setSelectedMovie(null);
  };

  if (selectedMovie) {
    return <Player movie={selectedMovie} onBack={handleBack} />;
  }

  return (
    <div className='Home'>
      <Navbar onLogout={onLogout} />

  
      <div className="hero">
        <img src={movie_bnn} alt="banner" className='baner_img' />
        <div className='hero_title'>
          <img src={logo} alt="logo" className='title' />
          <p className='hero_content'>
            In a world where power decides everything, one man dares to rise against the system.
            When betrayal runs deep and revenge burns brighter than fire, his story becomes a legend.
          </p>

          <div className='btn'>
            <button
              className='play_btn'
              onClick={() => setShowVideo(true)}
            >
              <img src={play_button} alt="play" /> Play
            </button>

            <button
              className='info_btn'
              onClick={() => setShowInfo(true)} 
            >
              <img src={info_button} alt="info" /> Info
            </button>
          </div>
        </div>
      </div>

      
      {showVideo && (
        <div className="video-overlay">
          <video
            autoPlay
            controls
            onEnded={() => setShowVideo(false)}
            className="video-player"
          >
            <source src={demoVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <button className="close-btn" onClick={() => setShowVideo(false)}>
            Back
          </button>
        </div>
      )}

      
      {showInfo && (
        <div className="info-modal">
          <div className="info-content">
            <h2>About Netflix</h2>
            <p>
              Netflix is a global streaming service founded in 1997 by Reed Hastings and Marc Randolph.
              It offers a huge library of movies, TV shows, and award-winning Netflix Originals.
              With over 250 million members in 190+ countries, Netflix changed the way people watch entertainment.
            </p>
            <ul>
              <li>📅 Founded: August 29, 1997</li>
              <li>🌍 Headquarters: Los Gatos, California, USA</li>
              <li>🎬 Popular Originals: Stranger Things, Squid Game, Money Heist, Wednesday</li>
              <li>💡 Watch anywhere, anytime — no ads!</li>
            </ul>
            <button className="close-info-btn" onClick={() => setShowInfo(false)}>Close</button>
          </div>
        </div>
      )}

      
      <div className="main-cards">
        <TitleCards onSelectMovie={handleSelectMovie} />
        <TitleCards title={"Dubbed Movies"} onSelectMovie={handleSelectMovie} />
      </div>

      <div className="more-cards">
        <TitleCards title={"Trending Movies"} category="top_rated" onSelectMovie={handleSelectMovie} />
        <TitleCards title={"UpComing Movies"} category="popular" onSelectMovie={handleSelectMovie} />
        <TitleCards title={"BlockBuster Movies"} category="now_playing" onSelectMovie={handleSelectMovie} />
        <TitleCards title={"Top Pick for YOU"} category="upcoming" onSelectMovie={handleSelectMovie} />
      </div>

      <Footer />
    </div>
  );
};

export default Home;
