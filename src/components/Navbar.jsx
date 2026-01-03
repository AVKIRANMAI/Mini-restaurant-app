import { useEffect, useRef, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar({ setData }) {
  const { user } = useContext(AuthContext);

  const searchRef = useRef();

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [parking, setParking] = useState("all");

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  useEffect(() => {
    let allData = JSON.parse(localStorage.getItem("evalData")) || [];

    // 🔍 Search
    if (search) {
      allData = allData.filter(
        (r) =>
          r.restaurantName.toLowerCase().includes(search.toLowerCase()) ||
          r.address.toLowerCase().includes(search.toLowerCase())
      );
    }

    // 🍽️ Type filter
    if (type !== "all") {
      allData = allData.filter((r) => r.type === type);
    }

    // 🚗 Parking filter
    if (parking !== "all") {
      const value = parking === "yes";
      allData = allData.filter((r) => r.parkingLot === value);
    }

    setData(allData);
  }, [search, type, parking]);

  return (
    <div className="navbar">
      {/* ✅ Role based heading */}
      <h3>
        {user?.role === "admin" ? "Admin Dashboard" : "Customer Dashboard"}
      </h3>

      {/* 🔍 Search */}
      <input
        ref={searchRef}
        placeholder="Search by name or address"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🍽️ All Types */}
      <select onChange={(e) => setType(e.target.value)}>
        <option value="all">All Types</option>
        <option value="Rajasthani">Rajasthani</option>
        <option value="Gujarati">Gujarati</option>
        <option value="Mughlai">Mughlai</option>
        <option value="Jain">Jain</option>
        <option value="Thai">Thai</option>
        <option value="North Indian">North Indian</option>
        <option value="South Indian">South Indian</option>
      </select>

      {/* 🚗 All Parking */}
      <select onChange={(e) => setParking(e.target.value)}>
        <option value="all">All Parking</option>
        <option value="yes">Parking Available</option>
        <option value="no">No Parking</option>
      </select>
    </div>
  );
}
