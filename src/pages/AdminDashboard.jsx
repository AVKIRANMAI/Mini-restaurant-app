import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RestaurantForm from "../components/RestaurantForm";
import RestaurantCard from "../components/RestaurantCard";

export default function AdminDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("evalData")) || [];
    setData(stored);
  }, []);

  return (
    <>
      <Navbar data={data} setData={setData} />
      <div className="layout">
        <RestaurantForm setData={setData} />
        <div className="cards">
          {data.map((el) => (
            <RestaurantCard key={el.restaurantID} {...el} isAdmin />
          ))}
        </div>
      </div>
    </>
  );
}
