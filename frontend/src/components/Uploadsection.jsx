import { useState } from "react";
import axios from "axios";
import diseaseInfo from "../data/diseaseInfo";

function UploadSection() {
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setImage(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Prediction failed. Make sure Flask backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const diseaseDetails =
    result && diseaseInfo[result.prediction.disease];

  return (
    <section className="upload-section">
      <h2>Analyze Your Skin</h2>

      <div className="upload-card">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        {image && (
          <img
            src={image}
            alt="preview"
            className="preview-image"
          />
        )}

        <button onClick={handleAnalyze}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {result && (
          <div className="result-card">
            <h3>Prediction Result</h3>

            <p>
              <strong>Primary Prediction:</strong>
            </p>

            <p>
              {result.prediction.disease} (
              {result.prediction.confidence}%)
            </p>

            <br />

            <h4>Top Predictions</h4>

            <ul>
              {result.top_predictions.map((item, index) => (
                <li key={index}>
                  {index + 1}. {item.disease} - {item.confidence}%
                </li>
              ))}
            </ul>

            {diseaseDetails && (
              <div className="disease-info-card">
                <h4>Disease Information</h4>

                <p>
                  <strong>Severity:</strong>{" "}
                  {diseaseDetails.severity === "High"
                    ? "🔴 High"
                    : diseaseDetails.severity === "Medium"
                    ? "🟡 Medium"
                    : "🟢 Low"}
                </p>

                <p>
                  <strong>Description:</strong>
                  <br />
                  {diseaseDetails.description}
                </p>

                <p>
                  <strong>Precautions:</strong>
                </p>

                <ul>
                  {diseaseDetails.precautions.map(
                    (item, index) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>

                <p
                  style={{
                    marginTop: "15px",
                    fontSize: "14px",
                    color: "#666",
                  }}
                >
                  ⚠️ This AI prediction is for educational
                  purposes only and should not replace
                  professional medical advice.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default UploadSection;