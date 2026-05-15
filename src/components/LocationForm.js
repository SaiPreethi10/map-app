import { useState } from 'react';

function LocationForm() {

  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');

  const [distance, setDistance] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!pickup || !drop) {
    alert("Please enter both locations");
    return;
  }

  try {
    // Convert pickup location to coordinates
    const pickupRes = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${pickup}`
    );
    const pickupData = await pickupRes.json();

    // Convert drop location to coordinates
    const dropRes = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${drop}`
    );
    const dropData = await dropRes.json();

    if (pickupData.length === 0 || dropData.length === 0) {
      alert("Location not found");
      return;
    }

    const lat1 = pickupData[0].lat;
    const lon1 = pickupData[0].lon;

    const lat2 = dropData[0].lat;
    const lon2 = dropData[0].lon;

    // Calculate distance using OpenRouteService
    const routeRes = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${lon1},${lat1};${lon2},${lat2}?overview=false`
    );

    const routeData = await routeRes.json();

    const distanceKm =
      (routeData.routes[0].distance / 1000).toFixed(2);

    const durationMin =
      (routeData.routes[0].duration / 60).toFixed(0);

    setDistance(distanceKm + " KM");
    setTime(durationMin + " Minutes");

  } catch (error) {
    console.log(error);
    alert("Error calculating route");
  }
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