import { useEffect, useState } from "react";
import api from "../api/api";

const CompanyProfile = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    website: "",
    description: "",
    location: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    try {
      const response = await api.get("/companies/profile/me");
      const profile = response.data.data.profile;

      setFormData({
        companyName: profile.companyName || "",
        industry: profile.industry || "",
        website: profile.website || "",
        description: profile.description || "",
        location: profile.location || ""
      });
    } catch (error) {
      console.log("No company profile found yet");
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      await api.post("/companies/profile", formData);
      setMessage("Company profile saved successfully.");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save company profile.");
    }
  };

  return (
    <main className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Company Profile</h2>
        <p>Add company details before posting internships.</p>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <label>Company Name</label>
        <input
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          placeholder="ABC Technologies"
          required
        />

        <label>Industry</label>
        <input
          name="industry"
          value={formData.industry}
          onChange={handleChange}
          placeholder="Software Development"
          required
        />

        <label>Website</label>
        <input
          name="website"
          value={formData.website}
          onChange={handleChange}
          placeholder="https://company.com"
        />

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Colombo, Sri Lanka"
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief company description"
          rows="5"
        />

        <button className="primary-btn full-btn" type="submit">
          Save Company Profile
        </button>
      </form>
    </main>
  );
};

export default CompanyProfile;