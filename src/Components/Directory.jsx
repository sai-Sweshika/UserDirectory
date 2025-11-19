import React, { useEffect, useState} from "react";
import axios from "axios";

function UserDirectoryApp() {
    const API = "https://jsonplaceholder.typicode.com/users";
    const page_size = 5;

    const [users,setUsers] = useState([]);
    const [page,setPage] = useState(0);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);
    const [search, setSearch] = useState("");
    const [openId,setOpenId] = useState(null);

    useEffect(()=>{
        setLoading(true);
        fetch(`${API}?_start=0&_limit=${page_size}`)
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setPage(1);
            })
            .catch(() => setError("Failed to fetch users"))
            .finally(() => setLoading(false));
    }, []);

      const loadMore = async () => {
    setLoading(true);
    try {
      const start = page * page_size;
      const res = await axios.get(`${API}?_start=${start}&_limit=${page_size}`);
      setUsers((prev) => [...prev, ...res.data]);
      setPage(page + 1);
    } catch (err) {
      setError("Failed to load more users");
    } finally {
      setLoading(false);
    }
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "Arial", maxWidth: 600, margin: "20px auto" }}>
      <h2>User Directory</h2>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 15 }}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

   
      {filtered.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid #fc4444ff",
            padding: 10,
            borderRadius: 5,
            marginBottom: 10,
          }}
        >
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>City: {user.address.city}</p>

          <button
            onClick={() => setOpenId(openId === user.id ? null : user.id)}
            style={{ marginTop: 5 }}
          >
            {openId === user.id ? "Hide Details" : "View Details"}
          </button>

          {openId === user.id && (
            <div style={{ marginTop: 10 }}>
              <p>Phone: {user.phone}</p>
              <p>Website: {user.website}</p>
            </div>
          )}
        </div>
      ))}

    
      <button onClick={loadMore} style={{ padding: "8px 12px" }}>
        Load More Users
      </button>

      <p style={{ marginTop: 10 }}>Total Loaded: {users.length}</p>
    </div>
  );
}
export default UserDirectoryApp;


