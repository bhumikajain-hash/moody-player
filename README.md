# 🎵 Moody Player: AI-Powered Emotion-Based Music System

Moody Player is an intelligent music recommendation system that dynamically adapts playlists to the user's current emotional state. By bridging AI-driven facial recognition with a modern MERN stack architecture, the application creates a personalized, emotion-aware listening experience.

## 🚀 Features
* **Real-time Emotion Detection:** Utilizes `FaceAPI.js` to analyze facial expressions via webcam.
* **Smart Playlist Mapping:** Automatically maps detected moods (e.g., Happy, Sad, Neutral) to curated music tracks.
* **Scalable Architecture:** Built on the MERN stack (MongoDB, Express, React, Node.js) for robust performance.
* **Cloud-Optimized Media:** Leverages `ImageKit` for high-performance, low-latency audio storage and delivery.
* **Responsive Dashboard:** A clean, intuitive UI built with `React.js` for seamless playback control.

## 🛠 Tech Stack
* **Frontend:** React.js, Tailwind CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **AI/ML:** FaceAPI.js
* **Media Management:** ImageKit (Cloud CDN)

## 📝 Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/bhumikajain-hash/moody-player.git

2. Install dependencies:
   ```bash
      pnpm install

3. Create a .env file and add your environment variables (MongoDB URI, ImageKit keys, etc.).   

4. Start the application:
   ```bash
   pnpm start