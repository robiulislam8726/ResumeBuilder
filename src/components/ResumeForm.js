import React from "react";
function ResumeForm({resumeData, setResumeData}){
    const handleChange =(e) => {
      const {name, value} = e.target;
      setResumeData ({...resumeData, [name]: value});
    };


    const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setResumeData({ ...resumeData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="form-section">
      <h2>📝 Enter Your Details</h2>

      {/* image section -Robiul */}
      <label className="text-left block font-semibold mt-2 mb-1">Profile Picture</label>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="mb-3"
      />

      <input
        type="text"
        name="name"
        value={resumeData.name}
        onChange={handleChange}
        placeholder="Full Name"
      />

      <input
        type="email"
        name="email"
        value={resumeData.email}
        onChange={handleChange}
        placeholder="Email Address"
      />

      <textarea
        name="skills"
        value={resumeData.skills}
        onChange={handleChange}
        placeholder="Skills (comma separated)"
      />

      <textarea
        name="education"
        value={resumeData.education}
        onChange={handleChange}
        placeholder="Education Details"
      />

      <textarea
        name="experience"
        value={resumeData.experience}
        onChange={handleChange}
        placeholder="Work Experience"
      />
    </div>
  );
}
export default ResumeForm;