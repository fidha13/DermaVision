import { useState } from "react";
import axios from "axios";
import diseaseInfo from "../data/diseaseInfo";
import productRecommendations from "../data/productRecommendations";
import "../styles/UploadSection.css";
function UploadSection() {
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [symptoms, setSymptoms] = useState("");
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
    if (!file && !symptoms.trim()) {
      alert("Upload an image or describe symptoms.");
      return;
    }

    const formData = new FormData();

    if (file) {
      formData.append("image", file);
    }

    formData.append("symptoms", symptoms);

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
    result?.prediction?.disease
      ? diseaseInfo[result.prediction.disease]
      : null;

  const recommendedProducts =
    result?.prediction?.disease
      ? productRecommendations[result.prediction.disease]
      : result?.symptom_prediction?.disease
      ? productRecommendations[result.symptom_prediction.disease]
      : null;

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

        <textarea
          placeholder="Describe symptoms (optional)..."
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          rows="4"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            marginBottom: "20px",
            resize: "none",
          }}
        />

        <button onClick={handleAnalyze}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {result && (
          <div className="result-card">

            <h3>Prediction Result</h3>

            {result.prediction && (
              <>
                <p>
                  <strong>Primary Prediction:</strong>
                </p>

                <p>
                  {result.prediction.disease} (
                  {result.prediction.confidence}%)
                </p>
              </>
            )}

            {result.symptom_prediction && (
              <>
                <h4>Symptom Analysis</h4>

                <p>
                  {result.symptom_prediction.disease}
                </p>
              </>
            )}

            {result.top_predictions &&
              result.top_predictions.length > 0 && (
                <>
                  <h4>Top Predictions</h4>

                  <ul>
                    {result.top_predictions.map(
                      (item, index) => (
                        <li key={index}>
                          {index + 1}. {item.disease} -{" "}
                          {item.confidence}%
                        </li>
                      )
                    )}
                  </ul>
                </>
              )}

            {diseaseDetails && (
              <div className="disease-info-card">

                <h4>Disease Information</h4>

                <p>
                  <strong>Severity:</strong>{" "}
                  {diseaseDetails.severity}
                </p>

                <p>
                  <strong>Description:</strong>
                </p>

                <p>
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
                  This AI prediction is intended for educational
                  purposes and should not replace professional
                  medical advice.
                </p>

              </div>
            )}

            {recommendedProducts && (
              <div className="product-card">

                <h4>Recommended Products</h4>

                {recommendedProducts.map(
                  (product, index) => (
                    <div
                      key={index}
                      style={{
                        marginBottom: "15px",
                        paddingBottom: "12px",
                        borderBottom:
                          "1px solid #eee",
                      }}
                    >
                      <strong>
                        {product.name}
                      </strong>

                      <p
                        style={{
                          marginTop: "5px",
                          color: "#666",
                          fontSize: "14px",
                        }}
                      >
                        {product.purpose}
                      </p>
                    </div>
                  )
                )}

                <p
                  style={{
                    fontSize: "13px",
                    color: "#888",
                    marginTop: "10px",
                  }}
                >
                  Product suggestions are general
                  recommendations and may not be
                  suitable for every individual.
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