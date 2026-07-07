import { useEffect, useState } from "react";
import api from "../api/api";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await api.get("/admin/users");
      setUsers(response.data.data.users);
    } catch (error) {
      console.log("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateStatus = async (userId, accountStatus) => {
    try {
      await api.patch(`/admin/users/${userId}/status`, {
        accountStatus
      });

      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update user status.");
    }
  };

  return (
    <main className="list-page">
      <div className="page-header">
        <div>
          <p className="tagline">Admin Panel</p>
          <h1>User Management</h1>
          <p>View students, companies and admins. Block or activate accounts.</p>
        </div>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Account Status</th>
              <th>Joined Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className="status-badge">{user.role}</span>
                </td>
                <td>
                  <span className="status-badge">{user.accountStatus}</span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  {user.role === "admin" ? (
                    <span>Protected</span>
                  ) : user.accountStatus === "active" ? (
                    <button
                      className="danger-btn"
                      onClick={() => updateStatus(user._id, "blocked")}
                    >
                      Block
                    </button>
                  ) : (
                    <button
                      className="success-btn"
                      onClick={() => updateStatus(user._id, "active")}
                    >
                      Activate
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default AdminUsers;