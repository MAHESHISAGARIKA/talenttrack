import { useState } from "react";
import api from "../api/api";

const PostInternship = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requiredSkills: "",
    location: "",
    internshipType: "onsite",
    duration: "",
    stipend: "",
    deadline: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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
      const payload = {
        ...formData,
        requiredSkills: formData.requiredSkills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill !== "")
      };

      await api.post("/internships", payload);

      setMessage("Internship posted successfully.");

      setFormData({
        title: "",
        description: "",
        requiredSkills: "",
        location: "",
        internshipType: "onsite",
        duration: "",
        stipend: "",
        deadline: ""
      });
    } catch (error) {
      setError(error.response?.data?.message || "Failed to post internship.");
    }
  };

  return (
    <main className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Post Internship</h2>
        <p>Create a new internship opportunity for students.</p>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <label>Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Full Stack Developer Intern"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the internship role"
          rows="5"
          required
        />

        <label>Required Skills</label>
        <input
          name="requiredSkills"
          value={formData.requiredSkills}
          onChange={handleChange}
          placeholder="React, Node.js, MongoDB"
        />

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Colombo"
          required
        />

        <label>Internship Type</label>
        <select
          name="internshipType"
          value={formData.internshipType}
          onChange={handleChange}
        >
          <option value="onsite">Onsite</option>
          <option value="remote">Remote</option>
          <option value="hybrid">Hybrid</option>
        </select>

        <label>Duration</label>
        <input
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          placeholder="6 months"
        />

        <label>Stipend</label>
        <input
          name="stipend"
          value={formData.stipend}
          onChange={handleChange}
          placeholder="Paid / Unpaid / Rs. 25000"
        />

        <label>Deadline</label>
        <input
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          required
        />

        <button className="primary-btn full-btn" type="submit">
          Post Internship
        </button>
      </form>
    </main>
  );
};

export default PostInternship;