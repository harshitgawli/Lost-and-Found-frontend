
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  Package,
  User,
  RefreshCw
} from "lucide-react";

import Navbar from "../components/Navbar";
import "./Claims.css";
import API_BASE_URL from "../config/api";

const API_URL = `${API_BASE_URL}/api/claims`;
function Claims() {
  const [myClaims, setMyClaims] = useState([]);
  const [incomingClaims, setIncomingClaims] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("incoming");

  const [reviewingId, setReviewingId] = useState(null);
  const [contacts, setContacts] = useState({});
  const [contactLoading, setContactLoading] = useState(null);

  const fetchClaims = async () => {
    setLoading(true);
    setError("");

    try {
      const [myResponse, incomingResponse] = await Promise.all([
        fetch(`${API_URL}/my-claims`, {
          credentials: "include"
        }),
        fetch(`${API_URL}/incoming`, {
          credentials: "include"
        })
      ]);

      if (!myResponse.ok || !incomingResponse.ok) {
        throw new Error("Unable to load claims. Please login again.");
      }

      const myData = await myResponse.json();
      const incomingData = await incomingResponse.json();

      setMyClaims(myData);
      setIncomingClaims(incomingData);

    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  const handleReview = async (claimId, status) => {
    const action = status === "APPROVED" ? "approve" : "reject";

    if (!window.confirm(`Are you sure you want to ${action} this claim?`)) {
      return;
    }

    setReviewingId(claimId);

    try {
      const response = await fetch(`${API_URL}/${claimId}/review`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.detail || "Unable to review claim.");
      }

      await fetchClaims();

    } catch (err) {
      alert(err.message);
    } finally {
      setReviewingId(null);
    }
  };

  const handleViewContacts = async (claimId) => {
    setContactLoading(claimId);

    try {
      const response = await fetch(`${API_URL}/${claimId}/contacts`, {
        credentials: "include"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.detail || "Unable to load contact details.");
      }

      setContacts((previous) => ({
        ...previous,
        [claimId]: data
      }));

    } catch (err) {
      alert(err.message);
    } finally {
      setContactLoading(null);
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toUpperCase()) {
      case "APPROVED":
        return "claim-status-approved";
      case "REJECTED":
        return "claim-status-rejected";
      default:
        return "claim-status-pending";
    }
  };

  const renderClaim = (claim, isIncoming) => {
    const contact = contacts[claim.id];

    return (
      <article className="claim-card" key={claim.id}>

        <div className="claim-card-top">
          <div>
            <span className="claim-id">CLAIM #{claim.id}</span>
            <h3>{claim.itemName}</h3>
          </div>

          <span className={`claim-status ${getStatusClass(claim.status)}`}>
            {claim.status}
          </span>
        </div>

        <div className="claim-person">
          <User size={17} />
          <span>
            {isIncoming
              ? `Claimed by: ${claim.claimantName}`
              : "Your submitted claim"}
          </span>
        </div>

        <div className="claim-reason">
          <strong>Claim reason</strong>
          <p>{claim.claimReason}</p>
        </div>

        <div className="claim-card-bottom">
          <span className="claim-date">
            <Clock size={15} />
            {claim.createdAt
              ? new Date(claim.createdAt).toLocaleString()
              : "Date unavailable"}
          </span>

          <Link
            to={`/items/${claim.itemId}`}
            className="claim-item-link"
          >
            View Item
          </Link>
        </div>

        {isIncoming && claim.status === "PENDING" && (
          <div className="claim-review-actions">
            <button
              className="claim-approve-btn"
              onClick={() => handleReview(claim.id, "APPROVED")}
              disabled={reviewingId === claim.id}
            >
              <CheckCircle size={17} />
              {reviewingId === claim.id ? "Please wait..." : "Approve"}
            </button>

            <button
              className="claim-reject-btn"
              onClick={() => handleReview(claim.id, "REJECTED")}
              disabled={reviewingId === claim.id}
            >
              <XCircle size={17} />
              Reject
            </button>
          </div>
        )}

        {claim.status === "APPROVED" && (
          <div className="claim-contact-section">

            {!contact ? (
              <button
                className="claim-contact-btn"
                onClick={() => handleViewContacts(claim.id)}
                disabled={contactLoading === claim.id}
              >
                <User size={17} />
                {contactLoading === claim.id
                  ? "Loading contacts..."
                  : "View Contact Details"}
              </button>
            ) : (
              <div className="claim-contact-details">
                <h4>Contact Details</h4>

                <div>
                  <strong>Reporter</strong>
                  <p>{contact.reporterName}</p>
                  <p>{contact.reporterContactNumber || "Number unavailable"}</p>
                </div>

                <div>
                  <strong>Claimant</strong>
                  <p>{contact.claimantName}</p>
                  <p>{contact.claimantContactNumber || "Number unavailable"}</p>
                </div>

                <small>
                  Coordinate with each other for the physical handover.
                  The reporter must mark the item returned after handover.
                </small>
              </div>
            )}

          </div>
        )}

      </article>
    );
  };

  const displayedClaims =
    activeTab === "incoming" ? incomingClaims : myClaims;

  return (
    <>
      <Navbar />

      <main className="claims-page">

        <Link to="/dashboard" className="claims-back-link">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="claims-header">
          <div>
            <span className="claims-eyebrow">CLAIM MANAGEMENT</span>
            <h1>My Claims</h1>
            <p>Manage item claims and connect with the right people.</p>
          </div>

          <button
            className="claims-refresh-btn"
            onClick={fetchClaims}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="claims-tabs">
          <button
            className={activeTab === "incoming" ? "active" : ""}
            onClick={() => setActiveTab("incoming")}
          >
            Incoming Claims
            <span>{incomingClaims.length}</span>
          </button>

          <button
            className={activeTab === "submitted" ? "active" : ""}
            onClick={() => setActiveTab("submitted")}
          >
            My Submitted Claims
            <span>{myClaims.length}</span>
          </button>
        </div>

        {loading ? (
          <div className="claims-empty">
            Loading claims...
          </div>
        ) : error ? (
          <div className="claims-error">
            {error}
          </div>
        ) : displayedClaims.length === 0 ? (
          <div className="claims-empty">
            <Package size={42} />
            <h3>No claims found</h3>
            <p>
              {activeTab === "incoming"
                ? "You haven't received any claims on your reported items."
                : "You haven't submitted any item claims yet."}
            </p>
          </div>
        ) : (
          <div className="claims-list">
            {displayedClaims.map((claim) =>
              renderClaim(claim, activeTab === "incoming")
            )}
          </div>
        )}

      </main>
    </>
  );
}

export default Claims;
