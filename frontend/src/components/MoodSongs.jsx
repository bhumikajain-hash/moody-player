import React from 'react'
import { useRef } from 'react';
import { useState } from 'react'

const MoodSongs = ({songs}) => {
  const [currentPlaying, setCurrentPlaying] = useState(null); // Track index of playing song
  const audioPlayer = useRef(null); // Ref to hold the Audio object
  const playSong = (url, index) => {
    // 1. If a song is already playing, stop it
    if (audioPlayer.current) {
      audioPlayer.current.pause();
      audioPlayer.current = null;
    }

    // 2. If the user clicked the same song that was playing, just pause it
    if (currentPlaying === index) {
      setCurrentPlaying(null);
      return;
    }

    // 3. Create new audio instance and play
    const audio = new Audio(url);
    audioPlayer.current = audio;
    setCurrentPlaying(index);
    
    audio.play().catch(err => console.error("Playback error:", err));

    // 4. Reset state when song ends
    audio.onended = () => setCurrentPlaying(null);
  };
  if (!Array.isArray(songs)) {
    return <div className="text-gray-400">Loading songs...</div>;
  }
  return (
    <div >
        {songs.map((song, index) => (
      <div key={index} className="bg-gray-800 flex justify-between text-white p-4 pr-2 rounded-lg mb-4">
        <div>
        <h3 className="text-lg font-bold italic">{song.title}</h3>
        <p className="text-gray-300 text-sm">{song.artist}</p>
        </div>
        <div className="flex gap-4">
            <button 
              onClick={() => playSong(song.audio, index)}
              className=" hover:scale-110 transition-transform"
            >
              {currentPlaying === index ? (
                 <i className="ri-pause-line text-3xl"></i>
              ) : (
                 <i className="ri-play-line text-3xl"></i>
              )}
            </button>
        </div>
        
      </div>
    ))}</div>
  )
}

export default MoodSongs