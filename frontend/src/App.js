import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [response, setResponse] = useState("");

  const sendData = async () => {
    const res = await fetch("http://localhost:5000/api/hello", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    const data = await res.json();
    setResponse(data.message);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Frontend ↔ Backend Connection</h2>

      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={sendData}>
        Send to Backend
      </button>

      <p>{response}</p>
    </div>
  );
}

export default App;
