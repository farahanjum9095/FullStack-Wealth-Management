import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/assets", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }).then(res => setAssets(res.data));
  }, []);

  return (
    <ul>
      {assets.map(a => (
        <li key={a.id}>{a.name} - ${a.value}</li>
      ))}
    </ul>
  );
}
