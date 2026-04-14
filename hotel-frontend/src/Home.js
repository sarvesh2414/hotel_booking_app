import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8080/hotels")
      .then(res => setHotels(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold text-center mb-6">
        🏨 Hotel List
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {hotels.map(h => (
          <div key={h.id} className="bg-white p-4 rounded-2xl shadow-lg">

            <h2 className="text-xl font-semibold">{h.name}</h2>
            <p className="text-gray-600">{h.location}</p>
            <p className="mt-2">{h.description}</p>

            <button
              onClick={() => navigate("/booking")}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Book Now
            </button>
            <button
  onClick={() => navigate("/booking", { state: h })}
  className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
>
  Book Now
</button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Home;