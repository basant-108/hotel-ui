import { useEffect, useState } from "react";

interface Room {
  roomNo: number;
  isAvailable: boolean;
  floor: number;
  index: number;
}

function App() {
  // ✅ API returns floors -> rooms, so use Room[][]
  const [rooms, setRooms] = useState<Room[][]>([]);
  const [numRooms, setNumRooms] = useState(1);
  const [message, setMessage] = useState(""); 

  const API_BASE = "https://hotel-reservation-demo-108-basant.onrender.com";

  const refreshRooms = () => {
    fetch(`${API_BASE}/hotel-reservation/rooms`)
      .then((res) => res.json())
      .then((data) =>{
       setRooms(data)
      });
  };

  useEffect(() => {
    refreshRooms();
  }, []);

  const handleBook = () => {
    fetch(`${API_BASE}/hotel-reservation/book`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ booking: numRooms }),
    })
      .then((res) =>  res.json())
      .then((data) => {
         setMessage(data.message);
        refreshRooms()
      });
  };

  const handleReset = () => {
    fetch(`${API_BASE}/hotel-reservation/reset-booking`, { method: "POST" })
      .then(() =>{ 
        setMessage("");
        refreshRooms()
      });
  };

  const handleRandom = () => {
    fetch(`${API_BASE}/hotel-reservation/random-book`, { method: "POST" })
      .then(() => { 
        setMessage("");
        refreshRooms()
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Controls */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="number"
          min="1"
          max="5"
          value={numRooms}
          onChange={(e) => setNumRooms(Number(e.target.value))}
          placeholder="No of Rooms"
        />
        <button onClick={handleBook}>Book</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleRandom}>Random</button>
      </div>

     {message && <div style={{ marginBottom: "20px", fontWeight: "bold" }}>{message}</div>}


      {/* Floors + Rooms */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {rooms.map((floor, fIdx) => (
          <div
            key={fIdx}
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${floor.length}, 40px)`,
              gap: "5px",
            }}
          >
            {floor.map((room, rIdx) => (
              <div
                key={rIdx}
                style={{
                  width: "40px",
                  height: "40px",
                  border: "1px solid black",
                  backgroundColor: room.isAvailable ? "white" : "red",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "10px",
                }}
                title={`Room ${room.roomNo}`}
              >
                {room.roomNo}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
