import { useLocation } from "react-router-dom";
import { useState } from "react";

function Booking() {

  const location = useLocation();
  const hotel = location.state;

  const [form, setForm] = useState({
    name: "",
    email: "",
    guests: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Name required";

    if (!form.email) {
      err.email = "Email required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      err.email = "Invalid email";
    }

    if (!form.guests || form.guests <= 0) {
      err.guests = "Enter valid guests";
    }

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSuccess("🎉 Booking Successful!");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-4">Book Your Stay</h1>

      {hotel && (
        <div className="bg-white p-4 rounded-xl shadow mb-4">
          <h2 className="text-xl font-semibold">{hotel.name}</h2>
          <p>{hotel.location}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow space-y-4">

        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 w-full"
          onChange={(e) => setForm({...form, name: e.target.value})}
        />
        {errors.name && <p className="text-red-500">{errors.name}</p>}

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          onChange={(e) => setForm({...form, email: e.target.value})}
        />
        {errors.email && <p className="text-red-500">{errors.email}</p>}

        <input
          type="number"
          placeholder="Guests"
          className="border p-2 w-full"
          onChange={(e) => setForm({...form, guests: e.target.value})}
        />
        {errors.guests && <p className="text-red-500">{errors.guests}</p>}

        <button className="bg-green-500 text-white px-4 py-2 rounded">
          Confirm Booking
        </button>
        <button onClick={() => window.history.back()}>
  ⬅ Back
</button>
<button disabled={!form.name || !form.email}></button>

        {success && <p className="text-green-600">{success}</p>}
      </form>

    </div>
  );
}

export default Booking;