const NewsItem = ({ title, description, src, url }) => {
  return (
    <div className="card bg-dark text-light h-100">
      <img
        src={src ? src : "https://via.placeholder.com/300x200"}
        className="card-img-top"
        alt="news"
      />

      <div className="card-body">
        <h5 className="card-title">
          {title ? title.slice(0, 50) : "No title available"}
        </h5>

        <p className="card-text">
          {description
            ? description.slice(0, 100) + "..."
            : "No description available"}
        </p>

        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
