import  { useEffect, useRef ,useState} from 'react';
// Use the version you installed with pnpm
import * as faceapi from '@vladmandic/face-api';
import axios from 'axios';
import MoodSongs from './MoodSongs';

export default function FacialExpression() {
  // @ts-ignore
  const videoRef = useRef();
  // @ts-ignore
  const canvasRef = useRef();
  const moodRef = useRef("");
  const lastFetchedMood = useRef("");
  const [mood, setMood] = useState("Detecting...");
    const [songs, setSongs] = useState([])

  const  handleVideoPlay= async()=> {
    // This interval runs every 500ms to detect the face
      if (videoRef.current && canvasRef.current) {
        const detections = await faceapi
          .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceLandmarks()
          .withFaceExpressions();

        // Get video dimensions
        const displaySize = { 
          width: videoRef.current.videoWidth, 
          height: videoRef.current.videoHeight 
        };

        // Match canvas size to video size
        
        // Resize results to fit the display
        const resizedDetections = faceapi.resizeResults(detections, displaySize);
        
        // Draw on canvas
        const canvas = canvasRef.current;
        faceapi.matchDimensions(canvasRef.current, displaySize);
 
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
        
        faceapi.draw.drawDetections(canvas, resizedDetections);
        faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
        faceapi.draw.drawFaceExpressions(canvas, resizedDetections);

        // Log the top mood to console (You'll use this for music logic later)
       if (detections.length > 0) {
  // 1. Get the expressions object
  const expressions = detections[0].expressions;

  // 2. Find the expression with the highest probability
  const topMood = Object.entries(expressions).reduce((prev, current) => {
    return prev[1] > current[1] ? prev : current;
  });
  moodRef.current = topMood[0];
  setMood(topMood[0]);


  // 3. Log just the name (e.g., "happy") and the score
  console.log(`Top Mood: ${topMood[0]} (${(topMood[1] * 100).toFixed(2)}%)`);
  if (topMood[0] !== lastFetchedMood.current) {
          lastFetchedMood.current = topMood[0]; // Block further calls for this mood
          
          try {
            console.log(`Fetching songs for new mood: ${topMood[0]}`);
            const response = await axios.get(`https://moody-player-1-eqmy.onrender.com/song?mood=${topMood[0]}`);
            
            // Final safety check: only update if the face hasn't changed moods again while waiting
            if (moodRef.current === topMood[0]) {
              setSongs(response.data.songs || []);
              console.log(response.data.songs)
            }
          } catch (error) {
            console.error("API Error:", error);
            lastFetchedMood.current = ""; // Reset on error so we can try again
          }
        }
       else {
        setMood("");
        lastFetchedMood.current = "";
      }

}
  

    };
  }

  useEffect(() => {
    const loadModels = async () => {
      // FIX: Changed from '/models' to '/model' to match your folder name
      const MODEL_URL = '/model'; 
      
      // Load the specific models needed for detection and expressions
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      
      startVideo();
    };

    const startVideo = () => {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then((stream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
           
          }
        })
        .catch((err) => console.error("Error accessing webcam: ", err));
    };

    loadModels();


  }, []);

 
 const getMoodColor = (currentMood) => {
  // Convert to lowercase and trim just in case
  const m = currentMood ? currentMood.toLowerCase().trim() : "";

  switch (m) {
    case 'happy': 
      return 'text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]';
    case 'sad': 
      return 'text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]';
    case 'angry': 
      return 'text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]';
    case 'surprised': 
      return 'text-purple-400 drop-shadow-[0_0_10px_rgba(192,132,252,0.5)]';
    case 'fearful': 
      return 'text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]';
    case 'disgusted': 
      return 'text-orange-500';
    case 'neutral': 
      return 'text-slate-300'; // Light gray for neutral
    default: 
      return 'text-white';
  }
};

  return (
    <div  className="flex flex-col bg-black/20 backdrop-blur-3xl border border-slate-700/10 rounded-3xl shadow-2xl shadow-white/5 w-[60rem] h-auto mx-auto mt-8 p-8" >
    <div className="flex gap-[6rem]" >

      <div className="flex-shrink-0">
        <h1 className="text-2xl mb-4 font-bold text-white">Live Mood Detection</h1>
       <div className="relative w-85 h-72">
        <video
          ref={videoRef}
          autoPlay
          muted
          className="w-full h-full object-cover border-2 border-white/10 rounded-lg shadow-2xl shadow-black"
        />
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0  w-full h-full"
        />
      </div>

       </div>

      <div className="flex flex-col items-start gap-4 mt-15">

      <h1 className="text-xl mb-2 font-bold text-white">Live Mood Detection</h1>

      <p className="text-gray-300">Your Mood: {mood?
        (<span className={`ml-2  font-bold transition-all duration-500 ease-in-out ${getMoodColor(mood)}`} >{mood}</span>):(<span className="ml-2 italic text-red-500">No face detected</span>)}</p>

      <p className="text-gray-300">Your current mood is being analyzed in real time. Enjoy music tailored to your feelings."Click the button below to start mood detection" :</p>

      <button onClick={handleVideoPlay}
        className="px-4 font-bold py-2 bg-gradient-to-r from-purple-600 to-indigo-600 shadow-[0_0_15px_rgba(168,85,247,0.4)] h-10 text-white rounded-lg hover:scale-105 active:scale-95 transition-transform duration-300"
      >Start Detection</button>
      
      </div>

    </div>

    <div className="mt-10">
      <h1 className="text-2xl mb-2 font-bold text-white">Recommended Songs</h1>
      <MoodSongs songs={songs} />
    </div>
    </div>
  );
}
