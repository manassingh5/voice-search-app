import React, { useState, useEffect } from "react";
import axios from "axios";

const App: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");

  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    // Initialize SpeechRecognition
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition is not supported in this browser.");
      return;
    }

    const recog = new SpeechRecognition();
    recog.continuous = false;
    recog.interimResults = false;
    recog.lang = "en-IN";

    recog.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      setIsListening(false);
      console.log("Recognized text:", text);
    };

    recog.onerror = (event: any) => {
      setError(event.error || "Speech recognition error");
      setIsListening(false);
    };

    recog.onend = () => setIsListening(false);

    setRecognition(recog);
  }, []);

  const startListening = () => {
    if (!recognition) return;
    setTranscript("");
    setError("");
    setIsListening(true);
    recognition.start();
  };

  const stopListening = () => {
    recognition?.stop();
    setIsListening(false);
  };

  const handleSearch = async () => {
    if (!transcript) return alert("Please say something first!");
  
    console.log("Searching properties for:", transcript);
  
    try {
      const response = await axios.post(
        "https://homeyatraapi.azurewebsites.net/api/Account/GetProperty",
        {
          superCategoryId: 0,
          propertyTypeIds: [0],
          statusId: 0,
          accountId: "string",
          searchTerm: transcript,  // <-- voice input
          pageNumber: 1,
          pageSize: 10,
          sortBy: "string",
          sortOrder: "string",
        },
        {
          headers: {
            "Content-Type": "application/json",
            "accept": "text/plain"
            // Add Authorization header here if your API needs it
            // "Authorization": `Bearer ${yourToken}`
          },
        }
      );
  
      console.log("API response:", response.data);
      alert("Check console for API results");
  
      // Optional: store in state to render results
      // setProperties(response.data.propertyInfo || []);
    } catch (err: any) {
      console.error("API error:", err.message);
      setError("Failed to call API");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🎙️ Voice Search Demo</h2>

      {error && <p style={styles.error}>{error}</p>}

      <div>
        <button
          onClick={startListening}
          disabled={isListening}
          style={styles.startButton}
        >
          Start Listening
        </button>
        <button
          onClick={stopListening}
          disabled={!isListening}
          style={styles.stopButton}
        >
          Stop
        </button>
      </div>

      <p style={{ marginTop: 20 }}>
        {isListening ? "Listening..." : "Click 'Start Listening' and speak"}
      </p>

      {transcript && (
        <div style={styles.resultBox}>
          <p>
            <strong>Recognized Text:</strong> {transcript}
          </p>
          <button style={styles.searchButton} onClick={handleSearch}>
            Search Properties
          </button>
        </div>
      )}
    </div>
  );
};

export default App;

// Inline styles
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    textAlign: "center",
    padding: 50,
    fontFamily: "Arial, sans-serif",
  },
  heading: { marginBottom: 20 },
  startButton: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 20px",
    marginRight: 10,
    borderRadius: 5,
    cursor: "pointer",
  },
  stopButton: {
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: 5,
    cursor: "pointer",
  },
  resultBox: {
    marginTop: 30,
    backgroundColor: "#f0f0f0",
    padding: 20,
    borderRadius: 10,
    display: "inline-block",
    textAlign: "center",
  },
  searchButton: {
    backgroundColor: "green",
    color: "white",
    border: "none",
    padding: "8px 16px",
    marginTop: 10,
    borderRadius: 5,
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
};
