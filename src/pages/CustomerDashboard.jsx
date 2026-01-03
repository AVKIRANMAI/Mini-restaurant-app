import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";

export default function CustomerDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(JSON.parse(localStorage.getItem("evalData")) || []);
  }, []);

  return (
    <>
      <Navbar data={data} setData={setData} />
      <div className="cards">
        {data.map((el) => (
          <RestaurantCard key={el.restaurantID} {...el} />
        ))}
      </div>
    </>
  );
}
