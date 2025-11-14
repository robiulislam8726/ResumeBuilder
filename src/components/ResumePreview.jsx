import React from "react";
import { jsPDF } from "jspdf";
import { FaDownload } from "react-icons/fa";

function ResumePreview({ resumeData }) {
  const {  
    name,
    email,
    address,
    countryCode,
    mobile,
    skills,
    education,
    experience,
    image,
  } = resumeData;

  const downloadPDF = () => {
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let y = 20; // start vertical position

    // Add image if exists
    if (image) {
    doc.addImage(image, "JPEG", pageWidth - 60, y, 40, 40);
    }

  doc.setFontSize(16);
  doc.text(name, margin, y + 10);

  doc.setFontSize(12);
  y += 25;

  
  const addWrappedText = (label, content) => {
    const maxWidth = pageWidth - margin * 2;
    const textLines = doc.splitTextToSize(`${label}: ${content}`, maxWidth);
    doc.text(textLines, margin, y);
    y += textLines.length * 7; 
  };

  addWrappedText("Email", email);
  addWrappedText("Address", address);
  addWrappedText("Mobile", `${countryCode} ${mobile}`);
  addWrappedText("Skills", skills);
  addWrappedText("Education", education);
  addWrappedText("Experience", experience);

  doc.save("My_Resume.pdf");
  };


  return (
    <div className="relative min-h-screen bg-gray-800 p-6 rounded-2xl shadow-lg break-words whitespace-pre-wrap overflow-hidden">
      <div className="max-w-xl mx-auto">
        <h2 className="text-xl font-semibold mb-4 text-center">📄 Resume Preview</h2>

        {image && (
          <img
            src={image}
            alt="Profile"
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
          />
        )}

        <p className="break-words whitespace-pre-wrap"><strong>Name:</strong> {name}</p>
        <p className="break-words whitespace-pre-wrap"><strong>Email:</strong> {email}</p>
        <p className="break-words whitespace-pre-wrap"><strong>Address:</strong> {address}</p>
        <p className="break-words whitespace-pre-wrap"><strong>Mobile:</strong> {countryCode} {mobile}</p>
        <p className="break-words whitespace-pre-wrap"><strong>Skills:</strong> {skills}</p>
        <p className="break-words whitespace-pre-wrap"><strong>Education:</strong> {education}</p>
        <p className="break-words whitespace-pre-wrap"><strong>Experience:</strong> {experience}</p>
      </div>

      {/* Bottom Center Button */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2">
        <button
          onClick={downloadPDF}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
        >
          <FaDownload /> Download PDF
        </button>
      </div>
    </div>
  );
}

export default ResumePreview;
