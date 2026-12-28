import { useEffect, useState } from "react";
import { Bell, ChevronDown, Search, User } from "lucide-react";
import styles from "./Header.module.css";

function Header({ onSearch }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchChange = (event) => {
    const query = event.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <a className={styles.logo} href="#home" aria-label="Netflix home">
          NETFLIX
        </a>

        <nav className={styles.nav} aria-label="Main navigation">
          <a className={styles.navLink} href="#home">Home</a>
          <a className={styles.navLink} href="#trending">TV Shows</a>
          <a className={styles.navLink} href="#popular">Movies</a>
          <a className={styles.navLink} href="#trending">New &amp; Popular</a>
          <a className={styles.navLink} href="#browse">My List</a>
        </nav>

        <div className={styles.rightSection}>
          <div className={styles.searchContainer}>
            {isSearchOpen && (
              <input
                aria-label="Search titles and genres"
                autoFocus
                className={styles.searchInput}
                onChange={handleSearchChange}
                placeholder="Titles or genres"
                type="search"
                value={searchQuery}
              />
            )}
            <button
              aria-expanded={isSearchOpen}
              aria-label={isSearchOpen ? "Close search" : "Open search"}
              className={styles.searchButton}
              onClick={() => setIsSearchOpen((open) => !open)}
              type="button"
            >
              <Search size={20} />
            </button>
          </div>

          <button
            aria-label="Notifications"
            className={styles.iconButton}
            type="button"
          >
            <Bell size={20} />
            <span className={styles.notificationBadge}>4</span>
          </button>

          <div className={styles.profileContainer}>
            <button
              aria-expanded={isProfileOpen}
              aria-label="Open profile menu"
              className={styles.profileButton}
              onClick={() => setIsProfileOpen((open) => !open)}
              type="button"
            >
              <span className={styles.profileAvatar}>
                <User size={20} />
              </span>
              <ChevronDown size={18} />
            </button>
            {isProfileOpen && (
              <div className={styles.profileMenu}>
                <a className={styles.profileMenuItem} href="#browse">Account</a>
                <a className={styles.profileMenuItem} href="#browse">Help Center</a>
                <hr className={styles.profileMenuDivider} />
                <button
                  className={styles.profileMenuItem}
                  onClick={() => setIsProfileOpen(false)}
                  type="button"
                >
                  Close menu
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;