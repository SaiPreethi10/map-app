import './App.css';

import MapComponent from './components/MapComponent';
import LocationForm from './components/LocationForm';

function App() {

  return (

    <div className="app-container">

      <h1 className="heading">
        Full Stack Map Application
      </h1>

      <div className="form-container">
        <LocationForm />
      </div>

      <div className="map-container">
        <MapComponent />
      </div>

    </div>
  );
}

export default App;