import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ProfilePreview({ token }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3000/api/profile", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setProfile(res.data));
  }, [token]);

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h2>{profile.name}</h2>
      <p>{profile.email}</p>
      <p>Skills: {profile.skills.join(", ")}</p>
      <p>GitHub: <a href={profile.github} target="_blank" rel="noreferrer">{profile.github}</a></p>
      <h3>Projects</h3>
      {profile.projects.map((proj, i) => (
        <div key={i}>
          <h4>{proj.title}</h4>
          <p>{proj.description}</p>
          <a href={proj.link} target="_blank" rel="noreferrer">View Project</a>
        </div>
      ))}
    </div>
  );
}
