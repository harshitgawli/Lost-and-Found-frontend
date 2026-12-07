
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("LOST");

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    location: "",
    description: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [existingImageUrl, setExistingImageUrl] = useState("");

  const [pageLoading, setPageLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch existing item details
  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await fetch(`${API_URL}/api/items/${id}`);

        if (!response.ok) {
          throw new Error("Unable to load item details.");
        }

        const item = await response.json();

        setFormData({
          itemName: item.itemName || "",
          category: item.category || "",
          location: item.location || "",
          description: item.description || ""
        });

        setStatus(item.status || "LOST");
        setExistingImageUrl(item.imageUrl || "");

      } catch (error) {
        setMessage(error.message);
      } finally {
        setPageLoading(false);
      }
    };

    fetchItem();
  }, [id]);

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

    if (file.size > 10 * 1024 * 1024) {
      setMessage("Image size must be less than 10 MB.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  }

  function removeNewImage() {
    if (preview) URL.revokeObjectURL(preview);

    setImage(null);
    setPreview("");

    const fileInput = document.getElementById("editItemImage");
    if (fileInput) fileInput.value = "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      // Keep the existing image unless a new one is uploaded
      let imageUrl = existingImageUrl;

      // Upload new image if selected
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

      // Update item in database
      const response = await fetch(
        `${API_URL}/api/items/${id}`,
        {
          method: "PUT",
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

      if (response.status === 401) {
        throw new Error("Please login again.");
      }

      if (response.status === 403) {
        throw new Error("You are not allowed to edit this item.");
      }

      if (!response.ok) {
        throw new Error("Could not update item details.");
      }

      setMessage("Item updated successfully!");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
      console.error(error);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (pageLoading) {
    return (
      <>
        <Navbar />
        <div className="dashboard-loading">Loading item details...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="report-page">
        <div className="report-heading">
          <span className="section-tag">CAMPUS LOST & FOUND</span>
          <h1>Edit Your Report</h1>
          <p>Update the information about your reported item.</p>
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
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="upload-section">
              <label htmlFor="editItemImage" className="upload-box">
                {preview || existingImageUrl ? (
                  <img
                    src={preview || existingImageUrl}
                    alt="Item preview"
                  />
                ) : (
                  <>
                    <UploadCloud size={43} />
                    <h3>Click to upload</h3>
                    <p>or drag and drop</p>
                    <span>JPG, PNG (Max 10 MB)</span>
                  </>
                )}
              </label>

              <input
                id="editItemImage"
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
                    onClick={removeNewImage}
                    aria-label="Remove new image"
                  >
                    <X size={17} />
                  </button>
                </div>
              )}
            </div>

          </div>

          {message && (
            <div className={`report-message ${
              message === "Item updated successfully!"
                ? "success"
                : "error"
            }`}>
              {message === "Item updated successfully!" && (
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
                  Updating...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Save Changes
                </>
              )}
            </button>

            <button
              type="button"
              className="reset-report"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </button>
          </div>

        </form>
      </main>
    </>
  );
}

export default EditItem;
