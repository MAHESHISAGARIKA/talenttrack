import { useEffect, useState } from "react";
import api from "../api/api";

const AdminInternships = () => {
  const [internships, setInternships] = useState([]);

  const fetchInternships = async () => {
    try {
      const response = await api.get("/admin/internships");
      setInternships(response.data.data.internships);
    } catch (error) {
      console.log("Failed to fetch internships");
    }
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const updateStatus = async (internshipId, status) => {
    try {
      await api.patch(`/admin/internships/${internshipId}/status`, {
        status
      });

      fetchInternships();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update internship status.");
    }
  };

  return (
    <main className="list-page">
      <div className="page-header">
        <div>
          <p className="tagline">Admin Panel</p>
          <h1>Internship Management</h1>
          <p>View all internship posts and open or close them.</p>
        </div>
      </div>

      <div className="card-grid">
        {internships.length === 0 ? (
          <p>No internships found.</p>
        ) : (
          internships.map((internship) => (
            <div className="item-card" key={internship._id}>
              <h3>{internship.title}</h3>

              <p>
                <strong>Company:</strong>{" "}
                {internship.companyProfile?.companyName || "Not available"}
              </p>

              <p>
                <strong>Company Email:</strong>{" "}
                {internship.companyUser?.email || "Not available"}
              </p>

              <p>
                <strong>Location:</strong> {internship.location}
              </p>

              <p>
                <strong>Type:</strong> {internship.internshipType}
              </p>

              <p>
                <strong>Skills:</strong>{" "}
                {internship.requiredSkills?.join(", ")}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="status-badge">{internship.status}</span>
              </p>

              <p>
                <strong>Deadline:</strong>{" "}
                {new Date(internship.deadline).toLocaleDateString()}
              </p>

              <div className="card-actions">
                <button
                  className="success-btn"
                  onClick={() => updateStatus(internship._id, "open")}
                >
                  Open
                </button>

                <button
                  className="danger-btn"
                  onClick={() => updateStatus(internship._id, "closed")}
                >
                  Close
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
};

export default AdminInternships;