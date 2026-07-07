import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const CompanyInternships = () => {
  const [internships, setInternships] = useState([]);

  const fetchMyInternships = async () => {
    try {
      const response = await api.get("/internships/company/my");
      setInternships(response.data.data.internships);
    } catch (error) {
      console.log("Failed to fetch company internships");
    }
  };

  useEffect(() => {
    fetchMyInternships();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this internship?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/internships/${id}`);
      fetchMyInternships();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete internship.");
    }
  };

  return (
    <main className="list-page">
      <div className="page-header">
        <div>
          <p className="tagline">Company Area</p>
          <h1>My Internship Posts</h1>
          <p>Manage internship posts and view applicants.</p>
        </div>

        <Link className="primary-btn" to="/company/post-internship">
          Post New Internship
        </Link>
      </div>

      <div className="card-grid">
        {internships.length === 0 ? (
          <p>No internship posts yet.</p>
        ) : (
          internships.map((internship) => (
            <div className="item-card" key={internship._id}>
              <h3>{internship.title}</h3>

              <p>
                <strong>Location:</strong> {internship.location}
              </p>

              <p>
                <strong>Type:</strong> {internship.internshipType}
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
                <Link
                  className="secondary-btn small-btn"
                  to={`/company/internships/${internship._id}/applicants`}
                >
                  View Applicants
                </Link>

                <button
                  className="danger-btn"
                  onClick={() => handleDelete(internship._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
};

export default CompanyInternships;