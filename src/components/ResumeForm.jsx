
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
  <div className="form-section space-y-4">
      <h2 className="text-xl font-semibold mb-2">📝 Enter Your Details</h2>

      {/* Profile Picture */}
      <div>
        <label className="block font-medium mb-1">Profile Picture</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full border border-gray-300 p-2 rounded-md"
        />
      </div>

      {/* Full Name */}
      <div>
        <label className="block font-medium mb-1">Full Name</label>
        <input
          type="text"
          name="name"
          value={resumeData.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full border border-gray-300 p-2 rounded-md text-black"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block font-medium mb-1">Email Address</label>
        <input
          type="email"
          name="email"
          value={resumeData.email}
          onChange={handleChange}
          placeholder="Email Address"
          className="w-full border border-gray-300 p-2 rounded-md text-black "
        />
      </div>

      {/* Address */}
      <div>
        <label className="block font-medium mb-1">Address</label>
        <textarea
          name="address"
          value={resumeData.address || ""}
          onChange={handleChange}
          placeholder="Enter full address"
          className="w-full border border-gray-300 p-2 rounded-md text-black"
        ></textarea>
      </div>

      {/* Mobile Number */}
      <div>
        <label className="block font-medium mb-1">Mobile Number</label>
        <div className="flex gap-2">
          <select
            name="countryCode"
            value={resumeData.countryCode || "+81"}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md w-28 text-black"
          >
            <option value="+81">🇯🇵 +81 (Japan)</option>
            <option value="+880">🇧🇩 +880 (Bangladesh)</option>
            <option value="+1">🇺🇸 +1 (USA)</option>
            <option value="+44">🇬🇧 +44 (UK)</option>
            <option value="+91">🇮🇳 +91 (India)</option>
          </select>

          <input
            type="tel"
            name="mobile"
            value={resumeData.mobile || ""}
            onChange={handleChange}
            placeholder="Enter mobile number"
            className="flex-1 border border-gray-300 p-2 rounded-md text-black"
          />
        </div>
      </div>

      {/* Skills */}
      <div>
        <label className="block font-medium mb-1">Skills</label>
        <textarea
          name="skills"
          value={resumeData.skills}
          onChange={handleChange}
          placeholder="Skills (comma separated)"
          className="w-full border border-gray-300 p-2 rounded-md text-black"
        />
      </div>

      {/* Education */}
      <div>
        <label className="block font-medium mb-1">Education</label>
        <textarea
          name="education"
          value={resumeData.education}
          onChange={handleChange}
          placeholder="Education Details"
          className="w-full border border-gray-300 p-2 rounded-md text-black"
        />
      </div>

      {/* Experience */}
      <div>
        <label className="block font-medium mb-1">Work Experience</label>
        <textarea
          name="experience"
          value={resumeData.experience}
          onChange={handleChange}
          placeholder="Work Experience"
          className="w-full border border-gray-300 p-2 rounded-md text-black"
        />
      </div>
    </div>
  );
}
export default ResumeForm;