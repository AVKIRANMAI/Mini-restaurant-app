import { useNavigate } from "react-router-dom";

export default function RestaurantCard(props) {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (!confirm("Are you sure you want to delete?")) return;

    const updated = JSON.parse(localStorage.getItem("evalData")).filter(
      (r) => r.restaurantID !== props.restaurantID
    );
    localStorage.setItem("evalData", JSON.stringify(updated));
    alert("Deleted successfully");
    window.location.reload();
  };

  return (
    <div className="card">
      <img src={props.image} />
      <h4>{props.restaurantName}</h4>
      <p>{props.address}</p>
      <p>{props.type}</p>
      <p>{props.parkingLot ? "Parking Available" : "No Parking"}</p>

      {props.isAdmin && (
        <>
          <button
            onClick={() =>
              navigate("/admin/restaurants/update", { state: props })
            }
          >
            Update
          </button>
          <button onClick={handleDelete}>Delete</button>
        </>
      )}
    </div>
  );
}
