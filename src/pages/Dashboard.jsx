
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../config/api";
import {
    UserRound,
    Mail,
    Phone,
    Package,
    Search,
    PlusCircle,
    LogOut,
    MapPin,
    Pencil,
    Trash2,
    CheckCircle,
    ClipboardList
} from "lucide-react";

const API_URL = `${API_BASE_URL}`;

function Dashboard() {
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);

    const [reports, setReports] = useState([]);
    const [reportsLoading, setReportsLoading] = useState(true);
    const [reportsError, setReportsError] = useState("");
    const [deletingId, setDeletingId] = useState(null);
    const [returningId, setReturningId] = useState(null);
    const [successMessage, setSuccessMessage] = useState("");

    // Fetch logged-in user's reports
    const fetchMyReports = async () => {
        try {
            setReportsError("");

            const response = await fetch(
                `${API_URL}/api/items/my-reports`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            if (!response.ok) {
                throw new Error("Unable to load your reports.");
            }

            const data = await response.json();
            setReports(data);

        } catch (err) {
            setReportsError(err.message);
        } finally {
            setReportsLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchMyReports();
        }
    }, [user]);

    // Mark report as returned
    const handleMarkReturned = async (id) => {
        const confirmed = window.confirm(
            "Have you physically received or handed over this item? Only confirm if the item has actually been returned."
        );

        if (!confirmed) return;

        setReturningId(id);
        setError("");
        setSuccessMessage("");

        try {
            const response = await fetch(
                `${API_URL}/api/items/${id}/return`,
                {
                    method: "PATCH",
                    credentials: "include"
                }
            );

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error("Please login again.");
                }

                if (response.status === 403) {
                    throw new Error("You are not allowed to update this report.");
                }

                const message = await response.text();
                throw new Error(message || "Unable to mark item as returned.");
            }

            const updatedItem = await response.json();

            setReports((previousReports) =>
                previousReports.map((item) =>
                    item.id === id ? updatedItem : item
                )
            );

            setSuccessMessage("Item successfully marked as returned!");

        } catch (err) {
            setError(err.message);
        } finally {
            setReturningId(null);
        }
    };

    // Delete report
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this report? This action cannot be undone."
        );

        if (!confirmed) return;

        setDeletingId(id);
        setError("");
        setSuccessMessage("");

        try {
            const response = await fetch(
                `${API_URL}/api/items/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error("Please login again.");
                }

                if (response.status === 403) {
                    throw new Error("You are not allowed to delete this report.");
                }

                throw new Error("Unable to delete this report.");
            }

            setReports((previousReports) =>
                previousReports.filter((item) => item.id !== id)
            );

            setSuccessMessage("Report deleted successfully!");

        } catch (err) {
            setError(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    // Logout
    const handleLogout = async () => {
        setError("");
        setLoggingOut(true);

        try {
            await logout();
            navigate("/");
        } catch (err) {
            setError(err.message || "Unable to logout. Please try again.");
        } finally {
            setLoggingOut(false);
        }
    };

    if (loading) {
        return <div className="dashboard-loading">Loading dashboard...</div>;
    }

    if (!user) {
        return (
            <div className="dashboard-loading">
                Please <Link to="/login">login</Link> to view your dashboard.
            </div>
        );
    }

    return (
        <div className="dashboard-page">

            <header className="dashboard-navbar">
                <Link to="/" className="dashboard-logo">
                    Lost<span>&</span>Found
                </Link>

                <button
                    className="dashboard-logout"
                    onClick={handleLogout}
                    disabled={loggingOut}
                >
                    <LogOut size={18} />
                    {loggingOut ? "Logging out..." : "Logout"}
                </button>
            </header>

            <main className="dashboard-container">

                {/* Welcome Section */}
                <section className="dashboard-welcome">
                    <div>
                        <p className="dashboard-subtitle">USER DASHBOARD</p>
                        <h1>Welcome, {user.name}!</h1>
                        <p>Manage your account and your Lost & Found activity.</p>
                    </div>

                    <div className="dashboard-avatar">
                        <UserRound size={36} />
                    </div>
                </section>

                {error && (
                    <div className="auth-error">{error}</div>
                )}

                {/* Profile Section */}
                <section className="dashboard-profile">
                    <h2>My Profile</h2>

                    <div className="profile-details">

                        <div className="profile-detail">
                            <UserRound size={20} />
                            <div>
                                <span>Full Name</span>
                                <strong>{user.name}</strong>
                            </div>
                        </div>

                        <div className="profile-detail">
                            <Mail size={20} />
                            <div>
                                <span>Email Address</span>
                                <strong>{user.email}</strong>
                            </div>
                        </div>

                        <div className="profile-detail">
                            <Phone size={20} />
                            <div>
                                <span>Contact Number</span>
                                <strong>{user.contactNumber}</strong>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Quick Actions */}
                <section className="dashboard-activity">
                    <h2>Quick Actions</h2>

                    <div className="dashboard-action-grid">

                        <Link to="/report" className="dashboard-action-card">
                            <PlusCircle size={28} />
                            <h3>Report an Item</h3>
                            <p>Report something you've lost or found.</p>
                        </Link>

                        <Link to="/browse" className="dashboard-action-card">
                            <Search size={28} />
                            <h3>Browse Items</h3>
                            <p>Search through reported lost and found items.</p>
                        </Link>

                        <Link to="/returned-items" className="dashboard-action-card">
                            <CheckCircle size={28} />
                            <h3>Returned Items</h3>
                            <p>View items successfully returned to their owners.</p>
                        </Link>

                        <Link to="/claims" className="dashboard-action-card">
                            <ClipboardList size={28} />
                            <h3>Manage Claims</h3>
                            <p>Review incoming claims and track your submitted claims.</p>
                        </Link>

                        <a href="#my-reports" className="dashboard-action-card">
                            <Package size={28} />
                            <h3>My Reports</h3>
                            <p>View and manage your reported items.</p>
                            <span className="coming-soon">
                                {reports.length} Reports
                            </span>
                        </a>

                    </div>
                </section>

                {/* My Reports Section */}
                <section className="dashboard-my-reports" id="my-reports">

                    <div className="my-reports-heading">
                        <div>
                            <h2>My Reports</h2>
                            <p>Items you have reported on Lost & Found.</p>
                        </div>

                        <span className="my-reports-count">
                            {reports.length} Items
                        </span>
                    </div>

                    {successMessage && (
                        <p className="reports-message">
                            {successMessage}
                        </p>
                    )}

                    {reportsLoading ? (
                        <p className="reports-message">
                            Loading your reports...
                        </p>
                    ) : reportsError ? (
                        <p className="reports-message reports-error">
                            {reportsError}
                        </p>
                    ) : reports.length === 0 ? (
                        <div className="reports-empty">
                            <Package size={42} />
                            <h3>No reports yet</h3>
                            <p>You haven't reported any lost or found items.</p>
                            <Link to="/report" className="reports-add-button">
                                <PlusCircle size={18} />
                                Report an Item
                            </Link>
                        </div>
                    ) : (
                        <div className="my-reports-grid">
                            {reports.map((item) => (
                                <div
                                    className="my-report-card"
                                    key={item.id}
                                >
                                    <Link
                                        to={`/items/${item.id}`}
                                        className="my-report-details-link"
                                    >
                                        <div className="my-report-image">
                                            {item.imageUrl ? (
                                                <img
                                                    src={item.imageUrl}
                                                    alt={item.itemName}
                                                />
                                            ) : (
                                                <Package size={42} />
                                            )}
                                        </div>

                                        <div className="my-report-content">
                                            <span
                                                className={`my-report-status ${
                                                    item.status?.toLowerCase()
                                                }`}
                                            >
                                                {item.status}
                                            </span>

                                            <h3>{item.itemName}</h3>

                                            <p className="my-report-category">
                                                {item.category}
                                            </p>

                                            <p className="my-report-location">
                                                <MapPin size={15} />
                                                {item.location}
                                            </p>

                                            <span className="my-report-id">
                                                Report ID: #{item.id}
                                            </span>
                                        </div>
                                    </Link>

                                    <div className="my-report-actions">

                                        {item.status?.toUpperCase() !== "RETURNED" && (
                                            <button
                                                className="my-report-return"
                                                onClick={() => handleMarkReturned(item.id)}
                                                disabled={
                                                    returningId === item.id ||
                                                    deletingId === item.id
                                                }
                                            >
                                                <CheckCircle size={16} />
                                                {returningId === item.id
                                                    ? "Updating..."
                                                    : "Mark Returned"}
                                            </button>
                                        )}

                                        <button
                                            className="my-report-edit"
                                            onClick={() =>
                                                navigate(`/edit-item/${item.id}`)
                                            }
                                            disabled={
                                                item.status?.toUpperCase() === "RETURNED" ||
                                                returningId === item.id ||
                                                deletingId === item.id
                                            }
                                        >
                                            <Pencil size={16} />
                                            Edit
                                        </button>

                                        <button
                                            className="my-report-delete"
                                            onClick={() => handleDelete(item.id)}
                                            disabled={
                                                deletingId === item.id ||
                                                returningId === item.id
                                            }
                                        >
                                            <Trash2 size={16} />
                                            {deletingId === item.id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>

                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default Dashboard;
