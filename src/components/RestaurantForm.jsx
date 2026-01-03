import { useState } from "react";

export default function RestaurantForm({ setData }) {
  const [form, setForm] = useState({
    restaurantName: "",
    address: "",
    type: "",
    parkingLot: "",
    image:
      "https://media.istockphoto.com/photos/interior-of-modern-loft-style-restaurant-with-fresh-flowers-and-picture-id1356890630?b=1&k=20&m=1356890630&s=170667a&w=0&h=EkRDv1B_raFg7uiktmA1BcZpZfPpsaX0OdCBLgs-jkw=",
  });

  const handleAdd = () => {
    if (Object.values(form).includes("")) {
      alert("Fill all fields");
      return;
    }

    const newRestaurant = {
      ...form,
      restaurantID: Date.now(),
      parkingLot: form.parkingLot === "true",
    };

    const prev = JSON.parse(localStorage.getItem("evalData")) || [];
    const updated = [...prev, newRestaurant];

    localStorage.setItem("evalData", JSON.stringify(updated));
    setData(updated);
    alert("Restaurant added successfully");

    setForm({
      restaurantName: "",
      address: "",
      type: "",
      parkingLot: "",
      image: form.image,
    });
  };

  return (
    <div className="sidebar">
      <h3>Add Restaurant</h3>
      <input
        placeholder="Name"
        value={form.restaurantName}
        onChange={(e) =>
          setForm({ ...form, restaurantName: e.target.value })
        }
      />
      <input
        placeholder="Address"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      <select onChange={(e) => setForm({ ...form, type: e.target.value })}>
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
        onChange={(e) => setForm({ ...form, parkingLot: e.target.value })}
      >
        <option value="">Parking</option>
        <option value="true">Available</option>
        <option value="false">Not Available</option>
      </select>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
