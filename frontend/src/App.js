import LetterGlitch from "./components/LetterGlitch";
import { useState } from "react";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const checkURL = async () => {
    try {
      const response = await fetch("https://phishing-detector-4zsj.onrender.com/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ url: url })
      });

      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      console.error(error);
    }
  };

  return (
  <div style={{ position: "relative", height: "100vh" }}>

    {/* 🔥 Background Effect */}
    <LetterGlitch 
      glitchSpeed={50} 
      centerVignette={true} 
      outerVignette={false} 
      smooth={true}
    />

    {/* 🔐 Main UI */}
    <div style={{
      position: "absolute",
      top: "0",
      left: "0",
      width: "100%",
      textAlign: "center",
      marginTop: "100px",
      color: "white"
    }}>
      
      <h1>🔐 Phishing Detection System</h1>

      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <br /><br />

      <button onClick={checkURL} style={{ padding: "10px 20px" }}>
        Check Website
      </button>

      <br /><br />

      {result !== null && (
        <h2 style={{ color: result === -1 ? "red" : "lightgreen" }}>
          {result === -1
            ? "⚠️ Phishing Website"
            : "✅ Safe Website"}
        </h2>
      )}

    </div>
  </div>
);
}

export default App;