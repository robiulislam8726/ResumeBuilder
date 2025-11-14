import React ,{useState, useEffect} from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import "./index.css";

function App() {
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem("resumeData");
    return saved
      ? JSON.parse(saved)
      : {  name: "",
          email: "",
          address: "",
          countryCode: "+81",
          mobile: "",
          skills: "",
          education: "",
          experience: "",
          image: "",};
  });

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
  }, [resumeData]);

  return (
      <div 
        className="min-h-screen bg-gray-900 text-white flex flex-col     items-center p-8">
        <h1 className="text-3xl font-bold mb-6">🧾 Dynamic Resume Builder</h1>

        <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
          <ResumePreview resumeData={resumeData} />
        </div>
      </div>
  );
}
export default App;