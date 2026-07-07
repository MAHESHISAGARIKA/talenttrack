import { useEffect, useState } from "react";
import api from "../api/api";

const StudentProfile = () => {
  const [formData, setFormData] = useState({
    university: "",
    degree: "",
    graduationYear: "",
    skills: "",
    githubUrl: "",
    linkedinUrl: "",
    portfolioUrl: "",
    cvUrl: "",
    bio: "",
    location: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const fetchProfile = async () => {
    try {
      const response = await api.get("/students/profile/me");
      const profile = response.data.data.profile;

      setFormData({
        university: profile.university || "",
        degree: profile.degree || "",
        graduationYear: profile.graduationYear || "",
        skills: profile.skills?.join(", ") || "",
        githubUrl: profile.githubUrl || "",
        linkedinUrl: profile.linkedinUrl || "",
        portfolioUrl: profile.portfolioUrl || "",
        cvUrl: profile.cvUrl || "",
        bio: profile.bio || "",
        location: profile.location || ""
      });
    } catch (error) {
      console.log("No student profile found yet");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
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

      setFormData({
        ...formData,
        cvUrl: response.data.data.cvUrl
      });

      setMessage("CV uploaded successfully. Now click Save Profile.");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to upload CV.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        ...formData,
        graduationYear: Number(formData.graduationYear),
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill !== "")
      };

      await api.post("/students/profile", payload);

      setMessage("Student profile saved successfully.");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save profile.");
    }
  };

  return (
    <main className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Student Profile</h2>
        <p>Add your academic details, skills, CV, GitHub and LinkedIn links.</p>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <label>University</label>
        <input
          name="university"
          value={formData.university}
          onChange={handleChange}
          placeholder="University of Jaffna"
          required
        />

        <label>Degree</label>
        <input
          name="degree"
          value={formData.degree}
          onChange={handleChange}
          placeholder="Computer Engineering"
          required
        />

        <label>Graduation Year</label>
        <input
          type="number"
          name="graduationYear"
          value={formData.graduationYear}
          onChange={handleChange}
          placeholder="2027"
        />

        <label>Skills</label>
        <input
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="React, Node.js, MongoDB"
        />

        <label>GitHub URL</label>
        <input
          name="githubUrl"
          value={formData.githubUrl}
          onChange={handleChange}
          placeholder="https://github.com/username"
        />

        <label>LinkedIn URL</label>
        <input
          name="linkedinUrl"
          value={formData.linkedinUrl}
          onChange={handleChange}
          placeholder="https://linkedin.com/in/username"
        />

        <label>Portfolio URL</label>
        <input
          name="portfolioUrl"
          value={formData.portfolioUrl}
          onChange={handleChange}
          placeholder="https://yourportfolio.com"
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
          name="cvUrl"
          value={formData.cvUrl}
          onChange={handleChange}
          placeholder="Uploaded CV link will appear here"
        />

        {formData.cvUrl && (
          <a
            href={formData.cvUrl}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            View Uploaded CV
          </a>
        )}

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Sri Lanka"
        />

        <label>Bio</label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Briefly describe yourself"
          rows="4"
        />

        <button className="primary-btn full-btn" type="submit">
          Save Profile
        </button>
      </form>
    </main>
  );
};

export default StudentProfile;