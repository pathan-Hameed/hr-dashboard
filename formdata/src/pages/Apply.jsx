import React, { useState } from "react";

export default function ApplyJobPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    skills: "",
    profilePic: null,
    resume: null
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // submit button
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    try {
      const response = await fetch("http://localhost:5000/api/applications", {
        method: "POST",
        body: data,
        credentials: "include",
      });

      const result = await response.json();

      if (response.ok) {
        setMessage("Application submitted successfully!");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          experience: "",
          skills: "",
          profilePic: null,
          resume: null
        });
      } else {
        setMessage(result.message || "Submission failed.");
      }
    } catch (error) {
      setMessage("Server error. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        {/* Job Details */}
        <div className="bg-indigo-50 p-6 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold text-indigo-700 mb-2">
            Frontend Developer
          </h2>
          <p className="text-gray-700 mb-2">
            <span className="font-semibold">Location:</span> Remote
          </p>
          <p className="text-gray-700 mb-4">
            We are looking for a skilled React.js developer to build scalable
            web applications and integrate REST APIs.
          </p>
          <div>
            <p className="font-semibold mb-2">Required Skills:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>React.js</li>
              <li>JavaScript (ES6+)</li>
              <li>HTML & CSS</li>
              <li>REST API Integration</li>
              <li>Git Basics</li>
            </ul>
          </div>
        </div>

        {/* Application Form */}
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Apply for this Position
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Experience (Years)</label>
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              required
              className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Skills</label>
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              required
              rows="3"
              className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Profile Picture</label>
              <input
                type="file"
                name="profilePic"
                accept="image/*"
                onChange={handleChange}
                required
                className="w-full border px-4 py-2 cursor-pointer rounded-md"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Resume (PDF)</label>
              <input
                type="file"
                name="resume"
                accept=".pdf"
                onChange={handleChange}
                required
                className="w-full border px-4 py-2 cursor-pointer rounded-md"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-2xl transition duration-200"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>

          {message && (
            <p className="text-center mt-4 font-medium text-gray-700">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}