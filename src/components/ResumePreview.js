import React from "react";
import {jsPDF} from "jspdf"
import { FaDownload } from "react-icons/fa";
function ResumePreview({ resumeData }) {
  const { name, email, skills, education, experience, image } = resumeData;

  const downloadPDF = () => {
    const doc = new jsPDF();
    if (image) {
      doc.addImage(image, "JPEG", 150, 10, 40, 40);
    }
    doc.text(`Name: ${name}`, 10, 10);
    doc.text(`Email: ${email}`, 10, 20);
    doc.text(`Skills: ${skills}`, 10, 30);
    doc.text(`Education: ${education}`, 10, 40);
    doc.text(`Experience: ${experience}`, 10, 50);
    doc.save("Resume.pdf");
  };

  return (
    <div className="preview-section">
      <h2>📄 Resume Preview</h2>

      <div className="resume-box">
        {/* ✅ Show uploaded image */}
        {image && (
          <div className="flex justify-center mb-3">
            <img
              src={image}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-2 border-blue-500"
            />
          </div>
        )}

        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Skills:</strong> {skills}</p>
        <p><strong>Education:</strong> {education}</p>
        <p><strong>Experience:</strong> {experience}</p>
      </div>

      <button onClick={downloadPDF} className="download-btn">
        <FaDownload /> Download PDF
      </button>
    </div>
  );
}

export default ResumePreview;