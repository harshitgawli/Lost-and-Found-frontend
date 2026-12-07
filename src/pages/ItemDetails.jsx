
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  ImageOff,
  Package,
  Tag,
  Send
} from "lucide-react";

import Navbar from "../components/Navbar";
import "./ItemDetails.css";
import API_BASE_URL from "../config/api";

function ItemDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [claimReason, setClaimReason] = useState("");
  const [claimMessage, setClaimMessage] = useState("");
  const [claimError, setClaimError] = useState("");
  const [claimLoading, setClaimLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    fetch(`${API_BASE_URL}/api/items/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Item not found");
        }
        return response.json();
      })
      .then((data) => {
        setItem(data);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load item details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleClaimSubmit = async (e) => {
    e.preventDefault();

    setClaimMessage("");
    setClaimError("");

    if (!claimReason.trim()) {
      setClaimError("Please explain why this item belongs to you.");
      return;
    }

    setClaimLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/claims/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify({
            claimReason: claimReason.trim()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.detail ||
          "Unable to submit claim."
        );
      }

      setClaimMessage(
        "Your claim has been submitted successfully. The reporter will review it."
      );

      setClaimReason("");

    } catch (err) {
      console.error(err);
      setClaimError(err.message);
    } finally {
      setClaimLoading(false);
    }
  };

  const isAvailable =
    item &&
    ["LOST", "FOUND"].includes(item.status?.toUpperCase());

  return (
    <>
      <Navbar />

      <main className="details-page">

        <Link to="/browse" className="back-link">
          <ArrowLeft size={18} />
          Back to Browse
        </Link>

        {loading && (
          <p className="details-message">
            Loading item details...
          </p>
        )}

        {error && (
          <p className="details-error">
            {error}
          </p>
        )}

        {!loading && !error && item && (

          <div className="details-card">

            {/* LEFT SIDE: IMAGE AND ITEM INFORMATION */}

            <div className="details-left">

              <div className="details-image">

                {item.imageUrl &&
                item.imageUrl.startsWith("https://") ? (
                  <img
                    src={item.imageUrl}
                    alt={item.itemName}
                  />
                ) : (
                  <div className="details-no-image">
                    <ImageOff size={50} />
                    <span>No image available</span>
                  </div>
                )}

              </div>

              <div className="details-content">

                <div className="details-badges">

                  <span
                    className={`details-status ${
                      item.status?.toUpperCase() === "LOST"
                        ? "lost-badge"
                        : item.status?.toUpperCase() === "FOUND"
                        ? "found-badge"
                        : "returned-badge"
                    }`}
                  >
                    {item.status}
                  </span>

                  <span className="details-category">
                    {item.category}
                  </span>

                </div>

                <h1>{item.itemName}</h1>

                <p className="details-description">
                  {item.description}
                </p>

                <div className="details-info">

                  <div>
                    <MapPin size={19} />

                    <div>
                      <small>Last seen / found at</small>
                      <strong>{item.location}</strong>
                    </div>
                  </div>

                  <div>
                    <Tag size={19} />

                    <div>
                      <small>Category</small>
                      <strong>{item.category}</strong>
                    </div>
                  </div>

                  <div>
                    <Package size={19} />

                    <div>
                      <small>Report ID</small>
                      <strong>#{item.id}</strong>
                    </div>
                  </div>

                </div>

                <Link
                  to="/browse"
                  className="details-button"
                >
                  Browse More Items
                </Link>

              </div>

            </div>

            {/* RIGHT SIDE: CLAIM FORM */}

            <div className="details-right">

              {isAvailable ? (

                <div className="claim-section">

                  <div className="claim-heading-icon">
                    <Package size={25} />
                  </div>

                  <h2>Is this your item?</h2>

                  <p>
                    Submit a claim by explaining how you can
                    identify this item. The reporter will
                    review your request.
                  </p>

                  <form onSubmit={handleClaimSubmit}>

                    <label htmlFor="claimReason">
                      Why does this item belong to you?
                    </label>

                    <textarea
                      id="claimReason"
                      value={claimReason}
                      onChange={(e) =>
                        setClaimReason(e.target.value)
                      }
                      placeholder="Describe unique marks, stickers, contents or identifying details..."
                      rows={6}
                      required
                    />

                    <button
                      type="submit"
                      disabled={claimLoading}
                    >
                      <Send size={17} />

                      {claimLoading
                        ? "Submitting..."
                        : "Submit Claim"}
                    </button>

                  </form>

                  {claimMessage && (
                    <p className="claim-success">
                      {claimMessage}
                    </p>
                  )}

                  {claimError && (
                    <p className="claim-error">
                      {claimError}
                    </p>
                  )}

                  <small className="claim-note">
                    Your contact details are shared only after
                    the reporter approves your claim.
                  </small>

                </div>

              ) : (

                <div className="claim-unavailable">
                  <Package size={32} />

                  <h2>Claim unavailable</h2>

                  <p>
                    This item is no longer available for claiming.
                  </p>
                </div>

              )}

            </div>

          </div>

        )}

      </main>
    </>
  );
}

export default ItemDetails;
