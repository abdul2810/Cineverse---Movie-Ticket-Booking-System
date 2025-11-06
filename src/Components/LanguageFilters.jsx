import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const LanguageFilters = () => {
  const [languages, setLanguages] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8090/api/languages")
      .then((res) => setLanguages(res.data));
  }, []);

  return (
    <div className="mt-5">
      <h4 className="mb-4">Movies by Language</h4>
      <div className="d-flex flex-wrap justify-content-center gap-3">
        {languages.map((lang, idx) => (
          <Link
            to={`/movies/lang/${lang}`}
            key={idx}
            className="language-card text-decoration-none text-dark d-flex align-items-center justify-content-end pe-4"
          >
            {lang}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LanguageFilters;
