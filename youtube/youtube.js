import React, { Component } from "react";

import React, { useState, useEffect } from 'react';
import './Youtube.css';

const Youtube = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=YOUR_API_KEY&channelId=UCE_M8A5yxnLfW0KghEeajjw&part=snippet,id&order=date&maxResults=4`
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setVideos(data.items || []);
      } catch (err) {
        console.error("Error fetching YouTube videos:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (loading) return <div className="youtube-loading">Loading videos...</div>;
  if (error) return <div className="youtube-error">Error: {error}</div>;
  if (!videos.length) return <div className="youtube-empty">No videos found</div>;

  return (
    <div className="youtube-container">
      <h2 className="youtube-title">Latest Videos</h2>
      <div className="youtube-grid">
        {videos.map((video) => (
          <div key={video.id.videoId} className="youtube-video">
            <a
              href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={video.snippet.thumbnails.medium.url}
                alt={video.snippet.title}
                className="youtube-thumbnail"
              />
              <h3 className="youtube-video-title">{video.snippet.title}</h3>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Youtube;