import React from "react";

function Projects() {
  return (
    <div>
      <h2>Projects</h2>

      <div className="card">
        <h3>Botnet Detection System (ML)</h3>
        <p>
          Built a machine learning-based system to detect network anomalies using 
          NetFlow data and FastAPI. Enabled real-time threat detection.
        </p>
      </div>

      <div className="card">
        <h3>Breast Cancer Detection (CNN)</h3>
        <p>
          Developed a deep learning model using CNN to classify cancer cells 
          from medical images with high accuracy.
        </p>
      </div>

      <div className="card">
        <h3>Music Streaming App</h3>
        <p>
          Developed responsive frontend using React.js with API integration 
          during a full-stack hackathon.
        </p>
      </div>
    </div>
  );
}

export default Projects;