// services/api.js
import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000"; // backend FastAPI URL

// Generic upload function
export const uploadFiles = async (endpoint, files) => {
  const formData = new FormData();

  // Append all files to the FormData object
  files.forEach((file) => {
    formData.append("files", file);
  });

  try {
    // Perform the POST request with the form data
    const response = await axios.post(`${API_BASE_URL}${endpoint}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
      responseType: "blob", // Ensures we get binary data (PDF)
    });

    // ✅ Ensure we are returning a proper Blob to frontend
    return new Blob([response.data], { type: response.headers["content-type"] });
  } catch (error) {
    console.error("Error uploading files:", error);
    throw new Error("File upload failed");
  }
};
