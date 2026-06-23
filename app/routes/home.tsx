import React, { useEffect, useState } from "react";
import axios from "axios";
import "../app.css";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log("Error fetching users:", error);
      });
  }, []);

  return (
    <div className="user-container">
      <h1>User List</h1>

      <div className="user-list">
        {listOfUser.map((user) => (
          <div className="user-card" key={user.id}>
            <h2>{user.name}</h2>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Username:</strong> {user.username}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>Website:</strong> {user.website}
            </p>

            <p>
              <strong>Address:</strong> {user.address.street},{" "}
              {user.address.city}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
