import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function UpdateRestaurant() {
  const location = useLocation();
  const navigate = useNavigate();

  const restaurant = location.state;

  // Safety check (edge case)
  if (!restaurant) {
    alert("No restaurant data found");
    navigate("/admin/dashboard");
    return null;
  }

  const [form, setForm] = useState({
    restaurantName: restaurant.restaurantName,
    address: restaurant.address,
    type: restaurant.type,
    parkingLot: restaurant.parkingLot,
    image: restaurant.image,
  });

  const handleUpdate = () => {
    // Empty form validation
    if (
      !form.restaurantName ||
      !form.address ||
      !form.type ||
      form.parkingLot === ""
    ) {
      alert("All fields are required");
      return;
    }

    // Confirm dialog
    const confirmUpdate = confirm("Are you sure you want to update?");
    if (!confirmUpdate) return;

    const prevData = JSON.parse(localStorage.getItem("evalData")) || [];

    const updatedData = prevData.map((item) =>
      item.restaurantID === restaurant.restaurantID
        ? {
            ...item,
            ...form,
            parkingLot: form.parkingLot === true || form.parkingLot === "true",
          }
        : item
    );

    localStorage.setItem("evalData", JSON.stringify(updatedData));

    alert("Restaurant updated successfully");

    navigate("/admin/dashboard");
  };

  return (
    <div className="center">
      <h2>Update Restaurant</h2>

      <input
        value={form.restaurantName}
        placeholder="Restaurant Name"
        onChange={(e) =>
          setForm({ ...form, restaurantName: e.target.value })
        }
      />

      <input
        value={form.address}
        placeholder="Address"
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="">Select Type</option>
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>

      <select
        value={form.parkingLot}
        onChange={(e) =>
          setForm({ ...form, parkingLot: e.target.value })
        }
      >
        <option value="">Parking</option>
        <option value="true">Available</option>
        <option value="false">Not Available</option>
      </select>

      <input
        value={form.image}
        placeholder="Image URL"
        onChange={(e) => setForm({ ...form, image: e.target.value })}
      />

      <button onClick={handleUpdate}>Update Restaurant</button>
    </div>
  );
}
