
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, CalendarDays, ImageOff, Search, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import "./Browse.css";
import API_BASE_URL from "../config/api";

const API_URL = `${API_BASE_URL}/api/items/returned`;

function ReturnedItems() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch(API_URL)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Could not load returned items");
                }
                return response.json();
            })
            .then((data) => {
                setItems(data);
                setError("");
            })
            .catch((err) => {
                console.error(err);
                setError("Unable to load returned items. Please check your backend.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const filteredItems = items.filter((item) =>
        item.itemName?.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase()) ||
        item.category?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Navbar />

            <main className="browse-page">

                <div className="browse-heading">
                    <div>
                        <span className="section-tag">CAMPUS LOST & FOUND</span>
                        <h1>Returned Items</h1>
                        <p>Items that have been successfully returned to their owners.</p>
                    </div>

                    <span className="item-count">
                        {filteredItems.length} items returned
                    </span>
                </div>

                <div className="browse-toolbar">
                    <div className="browse-search">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search returned items..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {loading && (
                    <p className="browse-message">Loading returned items...</p>
                )}

                {error && (
                    <p className="browse-error">{error}</p>
                )}

                {!loading && !error && filteredItems.length === 0 && (
                    <div className="browse-empty">
                        <CheckCircle size={35} />
                        <h3>No returned items yet</h3>
                        <p>Successfully returned items will appear here.</p>
                    </div>
                )}

                <div className="items-grid">
                    {!loading && !error &&
                        filteredItems.map((item) => (
                            <Link
                                to={`/items/${item.id}`}
                                className="item-card-link"
                                key={item.id}
                            >
                                <article className="item-card">

                                    <div className="item-image">
                                        {item.imageUrl &&
                                        item.imageUrl.startsWith("https://") ? (
                                            <img
                                                src={item.imageUrl}
                                                alt={item.itemName}
                                            />
                                        ) : (
                                            <div className="no-image">
                                                <ImageOff size={35} />
                                                <span>No image available</span>
                                            </div>
                                        )}

                                        <span className="status-badge found-badge">
                                            RETURNED
                                        </span>
                                    </div>

                                    <div className="item-info">
                                        <span className="item-category">
                                            {item.category}
                                        </span>

                                        <h3>{item.itemName}</h3>

                                        <p className="item-description">
                                            {item.description}
                                        </p>

                                        <div className="item-meta">
                                            <span>
                                                <MapPin size={15} />
                                                {item.location}
                                            </span>

                                            <span>
                                                <CalendarDays size={15} />
                                                Campus
                                            </span>
                                        </div>

                                    </div>
                                </article>
                            </Link>
                        ))}
                </div>

            </main>
        </>
    );
}

export default ReturnedItems;
