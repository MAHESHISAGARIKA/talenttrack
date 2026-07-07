import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import MatchScore from "../components/MatchScore";

const InternshipDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();

  const [internship, setInternship] = useState(null);
  const [studentProfile, setStudentProfile] = useState(null);

  const [coverLetter, setCoverLetter] = useState("");
  const [cvUrl, setCvUrl] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const fetchInternship = async () => {
    try {
      const response = await api.get(`/internships/${id}`);
      setInternship(response.data.data.internship);
    } catch (error) {
      setError("Failed to load internship details.");
    }
  };

  const fetchStudentProfile = async () => {
    try {
      if (isAuthenticated && user?.role === "student") {
        const response = await api.get("/students/profile/me");
        setStudentProfile(response.data.data.profile);
      }
    } catch (error) {
      console.log("Student profile not found");
    }
  };

  useEffect(() => {
    fetchInternship();
    fetchStudentProfile();
  }, [id, isAuthenticated, user?.role]);

  const calculateMatchDetails = () => {
    if (!studentProfile || !internship?.requiredSkills) {
      return null;
    }

    const studentSkills = studentProfile.skills.map((skill) =>
      skill.toLowerCase().trim()
    );

    const matchedSkills = internship.requiredSkills.filter((skill) =>
      studentSkills.includes(skill.toLowerCase().trim())
    );

    const missingSkills = internship.requiredSkills.filter(
      (skill) => !studentSkills.includes(skill.toLowerCase().trim())
    );

    const matchScore = Math.round(
      (matchedSkills.length / internship.requiredSkills.length) * 100
    );

    return {
      matchScore,
      matchedSkills,
      missingSkills
    };
  };

  const handleCVUpload = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only PDF, DOC and DOCX files are allowed.");
      return;
    }

    const uploadData = new FormData();
    uploadData.append("cv", file);

    try {
      setUploading(true);
      setError("");
      setMessage("");

      const response = await api.post("/upload/cv", uploadData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setCvUrl(response.data.data.cvUrl);
      setMessage("CV uploaded successfully. Now submit your application.");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to upload CV.");
    } finally {
      setUploading(false);
    }
  };

  const handleApply = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await api.post(`/applications/${id}/apply`, {
        coverLetter,
        cvUrl
      });

      setMessage(
        `Application submitted successfully. Match Score: ${response.data.data.application.matchScore}%`
      );

      setCoverLetter("");
      setCvUrl("");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to apply.");
    }
  };

  if (!internship) {
    return <div className="page-center">Loading internship...</div>;
  }

  const matchDetails = calculateMatchDetails();

  return (
    <main className="details-page">
      <section className="details-card">
        <p className="tagline">Internship Details</p>
        <h1>{internship.title}</h1>

        <p>
          <strong>Company:</strong>{" "}
          {internship.companyProfile?.companyName || "Company"}
        </p>

        <p>
          <strong>Industry:</strong>{" "}
          {internship.companyProfile?.industry || "Not provided"}
        </p>

        <p>
          <strong>Location:</strong> {internship.location}
        </p>

        <p>
          <strong>Type:</strong> {internship.internshipType}
        </p>

        <p>
          <strong>Duration:</strong> {internship.duration || "Not mentioned"}
        </p>

        <p>
          <strong>Stipend:</strong> {internship.stipend || "Not mentioned"}
        </p>

        <p>
          <strong>Deadline:</strong>{" "}
          {new Date(internship.deadline).toLocaleDateString()}
        </p>

        <p>
          <strong>Required Skills:</strong>{" "}
          {internship.requiredSkills?.join(", ")}
        </p>

        {isAuthenticated && user?.role === "student" && matchDetails && (
          <MatchScore
            score={matchDetails.matchScore}
            matchedSkills={matchDetails.matchedSkills}
            missingSkills={matchDetails.missingSkills}
          />
        )}

        {isAuthenticated && user?.role === "student" && !matchDetails && (
          <div className="info-box">
            Complete your student profile with skills to see your match score.
          </div>
        )}

        <h3>Description</h3>
        <p>{internship.description}</p>
      </section>

      {isAuthenticated && user?.role === "student" && (
        <form className="form-card apply-card" onSubmit={handleApply}>
          <h2>Apply for this Internship</h2>

          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}

          <label>Cover Letter</label>
          <textarea
            value={coverLetter}
            onChange={(event) => setCoverLetter(event.target.value)}
            placeholder="Write a short cover letter"
            rows="5"
          />

          <label>Upload CV</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleCVUpload}
          />

          {uploading && <p className="helper-text">Uploading CV...</p>}

          <label>CV URL</label>
          <input
            value={cvUrl}
            onChange={(event) => setCvUrl(event.target.value)}
            placeholder="Upload CV or paste CV link"
          />

          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              View Uploaded CV
            </a>
          )}

          <button className="primary-btn full-btn" type="submit">
            Submit Application
          </button>
        </form>
      )}

      {!isAuthenticated && (
        <div className="info-box">Please login as a student to apply.</div>
      )}
    </main>
  );
};

export default InternshipDetails;