import React, { useEffect, useRef, useState } from "react";

const CameraFeed: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"local" | "ip">("local");
  const [ipUrl, setIpUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode === "local") {
      const startCamera = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 480 },
            audio: false,
          });
          if (videoRef.current) videoRef.current.srcObject = stream;
        } catch (err: any) {
          console.error("Camera access denied:", err);
          setError("Unable to access the local camera. Please allow permissions.");
        }
      };
      startCamera();
    } else if (videoRef.current) {
      const srcObject = videoRef.current.srcObject as MediaStream;
      if (srcObject) {
        srcObject.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
  }, [mode]);

  const handleLoadIPFeed = () => {
    if (!ipUrl) {
      setError("Please enter a valid IP camera URL.");
      return;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
      videoRef.current.src = ipUrl;
    }
    setError(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white space-y-4">
      <h1 className="text-3xl font-bold mb-4">📷 Real-Time Edge Viewer</h1>

      <div className="flex gap-4">
        <button
          onClick={() => setMode("local")}
          className={`px-4 py-2 rounded-lg ${
            mode === "local" ? "bg-green-600" : "bg-gray-700"
          }`}
        >
          Local Camera
        </button>
        <button
          onClick={() => setMode("ip")}
          className={`px-4 py-2 rounded-lg ${
            mode === "ip" ? "bg-green-600" : "bg-gray-700"
          }`}
        >
          IP Camera
        </button>
      </div>

      {mode === "ip" && (
        <div className="flex flex-col items-center space-y-2">
          <input
            type="text"
            value={ipUrl}
            onChange={(e) => setIpUrl(e.target.value)}
            placeholder="Enter IP camera URL (http/rtsp)"
            className="px-4 py-2 rounded-md text-black w-80"
          />
          <button
            onClick={handleLoadIPFeed}
            className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Load Stream
          </button>
        </div>
      )}

      {error && <p className="text-red-500">{error}</p>}

      <video
        ref={videoRef}
        autoPlay
        playsInline
        controls={mode === "ip"}
        className="rounded-2xl border-4 border-green-500 shadow-lg mt-4"
      />
    </div>
  );
};

export default CameraFeed;
