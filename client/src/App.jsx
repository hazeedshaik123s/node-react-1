import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState({});

  useEffect(() => {
    fetch(import.meta.env.VITE_API_URL + "/api/user")
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.log("API Error:", err));
  }, []);

  return (
    <div>
      <h1>My React App</h1>

      <h2>Name: {user.name}</h2>

      <h2>Course: {user.course}</h2>
    </div>
  );
}

export default App;