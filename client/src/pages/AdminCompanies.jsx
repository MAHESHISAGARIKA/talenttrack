import { useEffect, useState } from "react";
import api from "../api/api";

const AdminCompanies = () => {
  const [companies, setCompanies] = useState([]);

  const fetchCompanies = async () => {
    try {
      const response = await api.get("/admin/companies");
      setCompanies(response.data.data.companies);
    } catch (error) {
      console.log("Failed to fetch companies");
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const updateStatus = async (companyId, status) => {
    try {
      await api.patch(`/admin/companies/${companyId}/status`, {
        status
      });

      fetchCompanies();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update company status.");
    }
  };

  return (
    <main className="list-page">
      <div className="page-header">
        <div>
          <p className="tagline">Admin Panel</p>
          <h1>Company Approvals</h1>
          <p>Approve or reject company profiles before recruitment activity.</p>
        </div>
      </div>

      <div className="card-grid">
        {companies.length === 0 ? (
          <p>No company profiles found.</p>
        ) : (
          companies.map((company) => (
            <div className="item-card" key={company._id}>
              <h3>{company.companyName}</h3>

              <p>
                <strong>Owner:</strong> {company.user?.name}
              </p>

              <p>
                <strong>Email:</strong> {company.user?.email}
              </p>

              <p>
                <strong>Industry:</strong> {company.industry}
              </p>

              <p>
                <strong>Location:</strong> {company.location || "Not provided"}
              </p>

              <p>
                <strong>Website:</strong>{" "}
                {company.website ? (
                  <a href={company.website} target="_blank" rel="noreferrer">
                    Visit Website
                  </a>
                ) : (
                  "Not provided"
                )}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="status-badge">{company.status}</span>
              </p>

              <p>{company.description}</p>

              <div className="card-actions">
                <button
                  className="success-btn"
                  onClick={() => updateStatus(company._id, "approved")}
                >
                  Approve
                </button>

                <button
                  className="danger-btn"
                  onClick={() => updateStatus(company._id, "rejected")}
                >
                  Reject
                </button>

                <button
                  className="secondary-action-btn"
                  onClick={() => updateStatus(company._id, "pending")}
                >
                  Pending
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
};

export default AdminCompanies;