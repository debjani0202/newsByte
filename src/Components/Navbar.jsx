const Navbar = ({ category, setCategory, setSearch, theme, setTheme }) => {
  const categories = [
    "general",
    "technology",
    "business",
    "health",
    "sports",
    "entertainment",
  ];

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <span className="navbar-brand badge bg-light text-dark fs-4">
          NewsByte
        </span>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {categories.map((cat) => (
              <li className="nav-item" key={cat}>
                <button
                  className={`nav-link btn btn-link ${
                    category === cat
                      ? "fw-bold text-warning"
                      : "text-dark"
                  }`}
                  onClick={() => {
                    setCategory(cat);
                    setSearch("");
                  }}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              </li>
            ))}
          </ul>

          <form
            className="d-flex"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search news"
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          <button
            className="btn btn-outline-secondary ms-3"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
