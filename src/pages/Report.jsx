
import { useState } from "react";
import {
  UploadCloud,
  ImagePlus,
  X,
  Send,
  LoaderCircle,
  CheckCircle
} from "lucide-react";

import Navbar from "../components/Navbar";
import "./Report.css";
import API_BASE_URL from "../config/api";

const API_URL = `${API_BASE_URL}`;

function Report() {
  const [status, setStatus] = useState("LOST");

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    location: "",
    description: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleImageChange(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  }

  function removeImage() {
    if (preview) URL.revokeObjectURL(preview);

    setImage(null);
    setPreview("");

    const fileInput = document.getElementById("itemImage");
    if (fileInput) fileInput.value = "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      let imageUrl = "";

      // Step 1: Upload image to Cloudinary
      if (image) {
        const imageFormData = new FormData();
        imageFormData.append("file", image);

        const uploadResponse = await fetch(
          `${API_URL}/api/images/upload`,
          {
            method: "POST",
            credentials: "include",
            body: imageFormData
          }
        );

        if (uploadResponse.status === 401) {
          throw new Error("Your session has expired. Please login again.");
        }

        if (!uploadResponse.ok) {
          throw new Error("Image upload failed.");
        }

        const uploadResult = await uploadResponse.json();
        imageUrl = uploadResult.imageUrl;
      }

      // Step 2: Save item details in MySQL
      const itemResponse = await fetch(
        `${API_URL}/api/items`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify({
            ...formData,
            status,
            imageUrl
          })
        }
      );

      if (itemResponse.status === 401) {
        throw new Error("Please login again to report an item.");
      }

      if (!itemResponse.ok) {
        throw new Error("Could not save item details.");
      }

      const savedItem = await itemResponse.json();

      setMessage(`Successfully reported! Item ID: ${savedItem.id}`);

      setFormData({
        itemName: "",
        category: "",
        location: "",
        description: ""
      });

      removeImage();
      setStatus("LOST");

    } catch (error) {
      console.error(error);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="report-page">
        <div className="report-heading">
          <span className="section-tag">CAMPUS LOST & FOUND</span>
          <h1>Report an Item</h1>
          <p>Help others by reporting a lost or found item.</p>
        </div>

        <form className="report-form" onSubmit={handleSubmit}>

          <div className="report-status">
            <button
              type="button"
              className={status === "LOST" ? "selected" : ""}
              onClick={() => setStatus("LOST")}
            >
              Lost Item
            </button>

            <button
              type="button"
              className={status === "FOUND" ? "selected" : ""}
              onClick={() => setStatus("FOUND")}
            >
              Found Item
            </button>
          </div>

          <div className="report-layout">

            <div className="report-fields">

              <div className="form-group">
                <label htmlFor="itemName">Item Name *</label>
                <input
                  id="itemName"
                  name="itemName"
                  placeholder="Enter item name"
                  value={formData.itemName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Books">Books</option>
                  <option value="Personal Accessories">
                    Personal Accessories
                  </option>
                  <option value="Bags">Bags</option>
                  <option value="Documents">Documents</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label htmlFor="location">Location *</label>
                <input
                  id="location"
                  name="location"
                  placeholder="Where did you lose/find it?"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Add details about the item..."
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="upload-section">
              <label htmlFor="itemImage" className="upload-box">
                {preview ? (
                  <img src={preview} alt="Selected item preview" />
                ) : (
                  <>
                    <UploadCloud size={43} />
                    <h3>Click to upload</h3>
                    <p>or drag and drop</p>
                    <span>JPG, PNG (Max 5 MB)</span>
                  </>
                )}
              </label>


              <input
                id="itemImage"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />

              {image && (
                <div className="selected-file">
                  <span>
                    <ImagePlus size={16} />
                    {image.name}
                  </span>

                  <button
                    type="button"
                    onClick={removeImage}
                    aria-label="Remove image"
                  >
                    <X size={17} />
                  </button>
                </div>
              )}
            </div>

          </div>

          {message && (
            <div className={`report-message ${
              message.startsWith("Successfully") ? "success" : "error"
            }`}>
              {message.startsWith("Successfully") && (
                <CheckCircle size={18} />
              )}
              {message}
            </div>
          )}

          <div className="report-actions">
            <button
              type="submit"
              className="submit-report"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Submit Report
                </>
              )}
            </button>

            <button
              type="reset"
              className="reset-report"
              onClick={() => {
                setFormData({
                  itemName: "",
                  category: "",
                  location: "",
                  description: ""
                });
                removeImage();
                setMessage("");
                setStatus("LOST");
              }}
            >
              Reset
            </button>
          </div>

        </form>
      </main>
    </>
  );
}

export default Report;
