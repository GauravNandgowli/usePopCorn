import "./App.css";
import NavBar from "./components/NavBar";
import Main from "./components/Main";
import NothingToShow from "./components/NothingToShow";
import { useEffect, useState } from "react";
import Loading from "./components/Loading";

function App() {
  const [movieList, setMovieList] = useState([]);
  const [watched, setWatched] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectID, setSelectID] = useState(null);
  const URL = `http://www.omdbapi.com/?i=tt3896198&apikey=${import.meta.env.VITE_API_KEY}&s=${query}&plot=full`;
  useEffect(() => {
    if (query.length > 2) {
      fetch(`${URL}`)
        .then((response) => response.json())
        .then((json) => {
          setMovieList(json);
          setLoading(false);
        });
    }
  }, [query]);

  return (
    <div className="h-dvh flex flex-col">
      <NavBar
        query={query}
        setQuery={setQuery}
        movieList={movieList.Search}
      ></NavBar>
      {!query ? (
        <NothingToShow>Nothing Here!! Please search something!</NothingToShow>
      ) : loading ? (
        <Loading />
      ) : (
        <Main
          movieList={movieList.Search}
          setSelectID={setSelectID}
          selectID={selectID}
          watched={watched}
          setWatched={setWatched}
        />
      )}
    </div>
  );
}

export default App;
