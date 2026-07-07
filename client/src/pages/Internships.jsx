import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import MatchScore from "../components/MatchScore";

const Internships = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuth();

  const [internships, setInternships] = useState([]);
  const [notice, setNotice] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    skill: "",
    location: "",
    type: "",
    minMatch: ""
  });

  const [loading, setLoading] = useState(true);

  const isStudent = isAuthenticated && user?.role === "student";

  const fetchInternships = async () => {
    try {
      setLoading(true);
      setNotice("");

      const endpoint = isStudent
        ? "/internships/recommended"
        : "/internships";

      const response = await api.get(endpoint, {
        params: filters
      });

      setInternships(response.data.data.internships);
    } catch (error) {
      if (isStudent && error.response?.status === 404) {
        setNotice(
          "Create your student profile with skills to see personalized match scores."
        );

        const response = await api.get("/internships", {
          params: filters
        });

        setInternships(response.data.data.internships);
      } else {
        console.log("Failed to fetch internships");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      fetchInternships();
    }
  }, [authLoading, isAuthenticated, user?.role]);

  const handleChange = (event) => {
    setFilters({
      ...filters,
      [event.target.name]: event.target.value
    });
  };

  const handleSearch = (event) => {
    event.preventDefault();
    fetchInternships();
  };

  const handleClear = () => {
    setFilters({
      search: "",
      skill: "",
      location: "",
      type: "",
      minMatch: ""
    });

    setTimeout(() => {
      fetchInternships();
    }, 100);
  };

  return (
    <main className="list-page">
      <div className="page-header">
        <div>
          <p className="tagline">
            {isStudent ? "Recommended Opportunities" : "Open Opportunities"}
          </p>
          <h1>Browse Internships</h1>
          <p>
            Search internships by title, skill, location, working type and match
            score.
          </p>
        </div>
      </div>

      {notice && <div className="info-box">{notice}</div>}

      <form className="filter-card advanced-filter-card" onSubmit={handleSearch}>
        <input
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search by title"
        />

        <input
          name="skill"
          value={filters.skill}
          onChange={handleChange}
          placeholder="Skill e.g. React"
        />

        <input
          name="location"
          value={filters.location}
          onChange={handleChange}
          placeholder="Location"
        />

        <select name="type" value={filters.type} onChange={handleChange}>
          <option value="">All Types</option>
          <option value="remote">Remote</option>
          <option value="onsite">Onsite</option>
          <option value="hybrid">Hybrid</option>
        </select>

        {isStudent && (
          <select
            name="minMatch"
            value={filters.minMatch}
            onChange={handleChange}
          >
            <option value="">Any Match</option>
            <option value="25">25%+</option>
            <option value="50">50%+</option>
            <option value="75">75%+</option>
            <option value="100">100%</option>
          </select>
        )}

        <button className="primary-btn" type="submit">
          Search
        </button>

        <button className="secondary-action-btn" type="button" onClick={handleClear}>
          Clear
        </button>
      </form>

      {loading ? (
        <div className="page-center">Loading internships...</div>
      ) : (
        <div className="card-grid">
          {internships.length === 0 ? (
            <p>No internships found.</p>
          ) : (
            internships.map((internship) => (
              <div className="item-card" key={internship._id}>
                <h3>{internship.title}</h3>

                <p>
                  <strong>Company:</strong>{" "}
                  {internship.companyProfile?.companyName || "Company"}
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

                {isStudent && internship.matchScore !== undefined && (
                  <MatchScore
                    score={internship.matchScore}
                    matchedSkills={internship.matchedSkills}
                    missingSkills={internship.missingSkills}
                  />
                )}

                <Link
                  className="secondary-btn small-btn"
                  to={`/internships/${internship._id}`}
                >
                  View Details
                </Link>
              </div>
            ))
          )}
        </div>
      )}
    </main>
  );
};

export default Internships;