import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>Job Portal</h1>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/jobs">Jobs</Link>
            <Link to="/post-job">Post Job</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/post-job" element={<PostJob />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

// Home Page with Hero, Features, Testimonials
function Home() {
  return (
    <div className="page home">
      {/* Hero Section */}
      <section className="hero">
        <h2>Welcome to Our Job Portal</h2>
        <p>Find your dream job or post your opening with ease!</p>
        <div className="hero-buttons">
          <Link to="/jobs" className="btn">Browse Jobs</Link>
          <Link to="/post-job" className="btn btn-outline">Post a Job</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h3>Why Choose Us?</h3>
        <div className="feature-cards">
          <div className="feature-card">
            <h4>Find Jobs</h4>
            <p>Search thousands of job openings in various industries.</p>
          </div>
          <div className="feature-card">
            <h4>Post Jobs</h4>
            <p>Recruit top talent by posting jobs for free and easy management.</p>
          </div>
          <div className="feature-card">
            <h4>Career Tips</h4>
            <p>Get expert advice to improve your resume and ace interviews.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h3>What Our Users Say</h3>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>"I found my dream job in just two weeks! Highly recommend this portal."</p>
            <span>- Alice M.</span>
          </div>
          <div className="testimonial-card">
            <p>"Posting jobs is so easy, and I got multiple applicants quickly."</p>
            <span>- John D.</span>
          </div>
        </div>
      </section>
    </div>
  );
}

// Jobs Page
function Jobs() {
  const initialJobs = [
    { id: 1, title: "Frontend Developer", company: "ABC Corp", category: "Frontend", location: "New York, NY", badge: "Hot Job" },
    { id: 2, title: "Backend Developer", company: "XYZ Ltd", category: "Backend", location: "San Francisco, CA", badge: "New" },
    { id: 3, title: "Fullstack Developer", company: "Tech Solutions", category: "Fullstack", location: "Chicago, IL", badge: "Hot Job" },
    { id: 4, title: "UI/UX Designer", company: "Creative Minds", category: "Design", location: "Austin, TX", badge: "" },
    { id: 5, title: "Project Manager", company: "Global Tech", category: "Management", location: "Seattle, WA", badge: "New" },
    { id: 6, title: "Data Analyst", company: "Insight Co", category: "Data", location: "Boston, MA", badge: "" },
    { id: 7, title: "DevOps Engineer", company: "CloudWorks", category: "Backend", location: "Denver, CO", badge: "Hot Job" },
    { id: 8, title: "Marketing Specialist", company: "AdPlus", category: "Marketing", location: "Miami, FL", badge: "" },
  ];

  const [jobs, setJobs] = useState(initialJobs);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [visible, setVisible] = useState(4);

  const handleApply = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
      alert("Successfully applied for this job!");
    }
  };

  const categories = ["All", "Frontend", "Backend", "Fullstack", "Design", "Management", "Data", "Marketing"];

  const filteredJobs = jobs
    .filter(job =>
      (job.title.toLowerCase().includes(search.toLowerCase()) ||
       job.company.toLowerCase().includes(search.toLowerCase()))
    )
    .filter(job => category === "All" || job.category === category)
    .slice(0, visible);

  const loadMore = () => setVisible(prev => prev + 4);

  return (
    <div className="page jobs">
      <h2>Available Jobs</h2>

      <div className="jobs-controls">
        <input
          type="text"
          placeholder="Search jobs or companies..."
          className="job-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="job-category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat, idx) => <option key={idx} value={cat}>{cat}</option>)}
        </select>
      </div>

      {filteredJobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        filteredJobs.map((job) => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <h3>{job.title}</h3>
              {job.badge && <span className="job-badge">{job.badge}</span>}
            </div>
            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Location:</strong> {job.location}</p>
            <button
              className="apply-btn"
              onClick={() => handleApply(job.id)}
              disabled={appliedJobs.includes(job.id)}
            >
              {appliedJobs.includes(job.id) ? "Applied" : "Apply"}
            </button>
          </div>
        ))
      )}

      {visible < jobs.length && (
        <button className="load-more" onClick={loadMore}>Load More Jobs</button>
      )}
    </div>
  );
}

// Enhanced Post Job Page
function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    category: "Frontend",
    description: ""
  });

  const categories = ["Frontend", "Backend", "Fullstack", "Design", "Management", "Data", "Marketing"];

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Job Posted!\nTitle: ${form.title}\nCompany: ${form.company}\nLocation: ${form.location}\nCategory: ${form.category}\nDescription: ${form.description}`
    );
    setForm({ title: "", company: "", location: "", category: "Frontend", description: "" });
    navigate("/jobs");
  };

  return (
    <div className="page post-job">
      <h2>Post a Job</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={form.company}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <select name="category" value={form.category} onChange={handleChange}>
          {categories.map((cat, idx) => <option key={idx} value={cat}>{cat}</option>)}
        </select>
        <textarea
          name="description"
          placeholder="Job Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <button type="submit">Post Job</button>
      </form>
    </div>
  );
}

export default App;