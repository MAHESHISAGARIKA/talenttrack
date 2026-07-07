const MatchScore = ({ score = 0, matchedSkills = [], missingSkills = [] }) => {
    const safeScore = Number(score) || 0;
  
    return (
      <div className="match-box">
        <div className="match-header">
          <span>Match Score</span>
          <strong>{safeScore}%</strong>
        </div>
  
        <div className="match-bar">
          <div
            className="match-fill"
            style={{
              width: `${safeScore}%`
            }}
          ></div>
        </div>
  
        {matchedSkills.length > 0 && (
          <div className="skill-section">
            <p>Matched Skills</p>
            <div className="skill-chip-list">
              {matchedSkills.map((skill) => (
                <span className="skill-chip matched-chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
  
        {missingSkills.length > 0 && (
          <div className="skill-section">
            <p>Missing Skills</p>
            <div className="skill-chip-list">
              {missingSkills.map((skill) => (
                <span className="skill-chip missing-chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };
  
  export default MatchScore;