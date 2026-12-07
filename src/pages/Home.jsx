
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API_BASE_URL from "../config/api";

import {
  Search,
  Laptop,
  BookOpen,
  Watch,
  Backpack,
  ArrowRight,
  ShieldCheck,
  Users,
  HeartHandshake,
  MapPin,
  ImageOff
} from "lucide-react";

import Navbar from "../components/Navbar";

function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { name: "All Items", icon: Search },
    { name: "Electronics", icon: Laptop },
    { name: "Books", icon: BookOpen },
    { name: "Accessories", icon: Watch },
    { name: "Bags", icon: Backpack }
  ];

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/items`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load items");
        }
        return response.json();
      })
      .then((data) => {
        const latestItems = [...data]
          .sort((a, b) => b.id - a.id)
          .slice(0, 3);

        setRecentItems(latestItems);
      })
      .catch((error) => {
        console.error("Error loading recent items:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/browse?search=${encodeURIComponent(search.trim())}`);
  };

  const handleCategoryClick = (category) => {
    if (category === "All Items") {
      navigate("/browse");
    } else {
      navigate(`/browse?category=${encodeURIComponent(category)}`);
    }
  };

  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="hero-text">
              <span className="hero-tag">
                <ShieldCheck size={16} />
                YOUR CAMPUS COMMUNITY
              </span>

              <h1>
                Lost Something?
                <br />
                <span>Find It Here!</span>
              </h1>

              <p>
                A campus community platform to report and
                find lost items. Help someone find their
                belongings or recover yours.
              </p>

              {/* Search Bar */}
              <form className="hero-search" onSubmit={handleSearch}>
                <Search size={21} />

                <input
                  type="text"
                  placeholder="Search for items... (e.g. Mobile, Bag, Wallet)"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit" aria-label="Search">
                  <Search size={21} />
                </button>
              </form>

              {/* Categories */}
              <div className="category-list">
                {categories.map((category, index) => {
                  const Icon = category.icon;

                  return (
                    <button
                      type="button"
                      className={`category-button ${
                        index === 0 ? "selected" : ""
                      }`}
                      key={category.name}
                      onClick={() => handleCategoryClick(category.name)}
                    >
                      <Icon size={16} />
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hero-illustration">
              <div className="illustration-circle">
                <Backpack size={115} strokeWidth={1.4} />
              </div>

              <div className="floating-search">
                <Search size={48} />
              </div>

              <span className="spark spark-one">✦</span>
              <span className="spark spark-two">✦</span>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="welcome-section">
          <div>
            <span className="section-tag">CAMPUS LOST & FOUND</span>
            <h2>One campus. One community.</h2>
            <p>
              Losing something is frustrating. Finding it
              should be easy. Let's help each other.
            </p>
          </div>

          <div className="welcome-stats">
            <div className="stat">
              <Users size={25} />
              <h3>Community</h3>
              <p>Students helping students</p>
            </div>

            <div className="stat">
              <HeartHandshake size={25} />
              <h3>Reunite</h3>
              <p>Bring belongings home</p>
            </div>

            <div className="stat">
              <ShieldCheck size={25} />
              <h3>Simple & Safe</h3>
              <p>College-focused platform</p>
            </div>
          </div>
        </section>

        {/* Recently Reported Items */}
        <section className="home-recent-section">
          <div className="home-recent-heading">
            <div>
              <span className="section-tag">EXPLORE</span>
              <h2>Recently reported items</h2>
              <p>Find what you're looking for around campus.</p>
            </div>

            <button
              className="view-all-button"
              onClick={() => navigate("/browse")}
            >
              Browse all items <ArrowRight size={18} />
            </button>
          </div>

          {loading && (
            <p className="home-recent-message">Loading recent items...</p>
          )}

          {!loading && recentItems.length === 0 && (
            <p className="home-recent-message">
              No items have been reported yet.
            </p>
          )}

          {!loading && recentItems.length > 0 && (
            <div className="home-recent-grid">
              {recentItems.map((item) => (
                <Link
                  to={`/items/${item.id}`}
                  className="home-recent-card"
                  key={item.id}
                >
                  <div className="home-recent-image">
                    {item.imageUrl &&
                    item.imageUrl.startsWith("https://") ? (
                      <img src={item.imageUrl} alt={item.itemName} />
                    ) : (
                      <div className="home-recent-no-image">
                        <ImageOff size={32} />
                        <span>No image available</span>
                      </div>
                    )}

                    <span
                      className={`home-recent-status ${
                        item.status?.toUpperCase() === "LOST"
                          ? "lost-badge"
                          : "found-badge"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="home-recent-info">
                    <span>{item.category}</span>
                    <h3>{item.itemName}</h3>
                    <p>{item.description}</p>

                    <div className="home-recent-location">
                      <MapPin size={15} />
                      {item.location}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default Home;
