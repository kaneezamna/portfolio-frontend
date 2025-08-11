import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function ProfileForm({ token }) {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    skills: "",
    github: "",
    projects: [{ title: "", description: "", link: "" }]
  });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/api/profile", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      if (res.data) {
        setProfile({
          ...res.data,
          skills: res.data.skills?.join(",") || "",
        });
      }
    });
  }, [token]);

  const saveProfile = () => {
    axios.post("http://localhost:3000/api/profile", {
      ...profile,
      skills: profile.skills.split(",").map(s => s.trim())
    }, { headers: { Authorization: `Bearer ${token}` } })
    .then(() => navigate("/preview"));
  };

  return (
    <div>
      <h2>Edit Profile</h2>
      <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} placeholder="Name" />
      <input value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} placeholder="Email" />
      <input value={profile.skills} onChange={e => setProfile({ ...profile, skills: e.target.value })} placeholder="Skills (comma separated)" />
      <input value={profile.github} onChange={e => setProfile({ ...profile, github: e.target.value })} placeholder="GitHub Link" />

      <h4>Project</h4>
      <input value={profile.projects[0].title} onChange={e => setProfile({ ...profile, projects: [{ ...profile.projects[0], title: e.target.value }] })} placeholder="Project Title" />
      <input value={profile.projects[0].description} onChange={e => setProfile({ ...profile, projects: [{ ...profile.projects[0], description: e.target.value }] })} placeholder="Project Description" />
      <input value={profile.projects[0].link} onChange={e => setProfile({ ...profile, projects: [{ ...profile.projects[0], link: e.target.value }] })} placeholder="Project Link" />

      <button onClick={saveProfile}>Save</button>
      <Link to="/preview">Preview</Link>
    </div>
  );
}
