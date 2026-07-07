import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

const InternshipApplicants = () => {
  const { internshipId } = useParams();
  const [applications, setApplications] = useState([]);

  const fetchApplicants = async () => {
    try {
      const response = await api.get(`/applications/internship/${internshipId}`);
      setApplications(response.data.data.applications);
    } catch (error) {
      console.log("Failed to fetch applicants");
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, [internshipId]);

  const updateStatus = async (applicationId, status) => {
    try {
      await api.patch(`/applications/${applicationId}/status`, { status });
      fetchApplicants();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status.");
    }
  };

  return (
    <main className="list-page">
      <div className="page-header">
        <div>
          <p className="tagline">Recruitment Pipeline</p>
          <h1>Applicants</h1>
          <p>Review applicants, match score, student profile and update status.</p>
        </div>
      </div>

      <div className="card-grid">
        {applications.length === 0 ? (
          <p>No applicants yet.</p>
        ) : (
          applications.map((application) => (
            <div className="item-card" key={application._id}>
              <h3>{application.studentUser?.name}</h3>

              <p>
                <strong>Email:</strong> {application.studentUser?.email}
              </p>

              <p>
                <strong>University:</strong>{" "}
                {application.studentProfile?.university}
              </p>

              <p>
                <strong>Degree:</strong> {application.studentProfile?.degree}
              </p>

              <p>
                <strong>Skills:</strong>{" "}
                {application.studentProfile?.skills?.join(", ")}
              </p>

              <p>
                <strong>Match Score:</strong> {application.matchScore}%
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="status-badge">{application.status}</span>
              </p>

              {application.cvUrl && (
                <a
                  className="secondary-btn small-btn"
                  href={application.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View CV
                </a>
              )}

              <label>Update Status</label>
              <select
                value={application.status}
                onChange={(event) =>
                  updateStatus(application._id, event.target.value)
                }
              >
                <option value="applied">Applied</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="interview">Interview</option>
                <option value="selected">Selected</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          ))
        )}
      </div>
    </main>
  );
};

export default InternshipApplicants;