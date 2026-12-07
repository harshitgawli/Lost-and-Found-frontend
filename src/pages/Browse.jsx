
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, MapPin, CalendarDays, ImageOff } from "lucide-react";
import Navbar from "../components/Navbar";
import "./Browse.css";
import API_BASE_URL from "../config/api";

const API_URL = `${API_BASE_URL}/api/items`;
function Browse() {
  const [searchParams] = useSearchParams();

  const initialSearch = searchParams.get("search") || "";
  const initialCategory = searchParams.get("category") || "";

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState("ALL");
  const [category, setCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load items");
        }
        return response.json();
      })
      .then((data) => {
        setItems(data);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load items. Please check your backend.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.itemName?.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase()) ||
      item.category?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "ALL" ||
      item.status?.toUpperCase() === status;

    const matchesCategory =
      !category ||
      (category === "Books"
        ? item.category?.toLowerCase() === "book" ||
          item.category?.toLowerCase() === "books"
        : category === "Accessories"
        ? item.category?.toLowerCase().includes("accessor")
        : item.category?.toLowerCase() === category.toLowerCase());

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const clearCategory = () => {
    setCategory("");
  };

  return (
    <>
      <Navbar />

      <main className="browse-page">
        <div className="browse-heading">
          <div>
            <span className="section-tag">CAMPUS LOST & FOUND</span>
            <h1>Browse Items</h1>
            <p>Find what you're looking for around campus.</p>
          </div>

          <span className="item-count">
            {filteredItems.length} items found
          </span>
        </div>

        <div className="browse-toolbar">
          <div className="browse-search">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="status-filters">
            {["ALL", "LOST", "FOUND"].map((value) => (
              <button
                key={value}
                className={status === value ? "filter-active" : ""}
                onClick={() => setStatus(value)}
              >
                {value === "ALL"
                  ? "All Items"
                  : value.charAt(0) + value.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {category && (
          <div className="active-category">
            <span>Category: <strong>{category}</strong></span>
            <button onClick={clearCategory}>Clear filter ✕</button>
          </div>
        )}

        {loading && (
          <p className="browse-message">Loading items...</p>
        )}

        {error && (
          <p className="browse-error">{error}</p>
        )}

        {!loading && !error && filteredItems.length === 0 && (
          <div className="browse-empty">
            <Search size={35} />
            <h3>No items found</h3>
            <p>Try another search or change the filter.</p>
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

                    <span
                      className={`status-badge ${
                        item.status?.toUpperCase() === "LOST"
                          ? "lost-badge"
                          : "found-badge"
                      }`}
                    >
                      {item.status}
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

export default Browse;
