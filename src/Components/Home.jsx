import React from "react";
import { useLocation } from "react-router-dom";
import AllMoviesList from "./AllMoviesList";
import LanguageFilters from "./LanguageFilters";

const Home = (props) => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("search");

  return (
    <div>
      <AllMoviesList {...props} />
      
      {/* ✅ Show LanguageFilters only if search is not active */}
      {!query && <LanguageFilters />}
    </div>
  );
};

export default Home;
