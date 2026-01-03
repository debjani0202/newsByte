import { useEffect, useState } from "react";
import NewsItem from "./Newsitem";
import Spinner from "./Spinner";

const Newsboard = ({ category, search }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);

      try {
        let url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${import.meta.env.VITE_API_KEY}`;

        if (search) {
          url += `&q=${search}`;
        } else {
          url += `&category=${category}`;
        }

        const response = await fetch(url);
        const data = await response.json();

        setArticles(data.articles || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category, search]);

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">
        Latest <span className="badge bg-danger">News</span>
      </h2>

      {loading && <Spinner />}

      <div className="row">
        {!loading &&
          articles.map((news, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <NewsItem
                title={news.title}
                description={news.description}
                src={news.urlToImage}
                url={news.url}
              />
            </div>
          ))}
      </div>
    </div>
  );
};

export default Newsboard;
