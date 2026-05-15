import { useState } from 'react';

function LocationForm() {

  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');

  const [distance, setDistance] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e) => {

    e.preventDefault();

    // Dummy calculation
    setDistance("12 KM");
    setTime("25 Minutes");
  };

  return (

    <div style={{ marginBottom: "20px" }}>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Pickup Location"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
            width: "250px"
          }}
        />

        <input
          type="text"
          placeholder="Enter Drop Location"
          value={drop}
          onChange={(e) => setDrop(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
            width: "250px"
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px"
          }}
        >
          Calculate
        </button>

      </form>

      <div style={{ marginTop: "20px" }}>

        <h3>Trip Details</h3>

        <p>
          <strong>Pickup:</strong> {pickup}
        </p>

        <p>
          <strong>Drop:</strong> {drop}
        </p>

        <p>
          <strong>Estimated Distance:</strong> {distance}
        </p>

        <p>
          <strong>Estimated Travel Time:</strong> {time}
        </p>

      </div>

    </div>
  );
}

export default LocationForm;