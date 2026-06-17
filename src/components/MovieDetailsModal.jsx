import { useEffect, useState } from "react";
import Loading from "./Loading";

function MovieDetailsModal({ movieId, onClose, setWatched }) {
  const [movieDetails, setMovieDetails] = useState({});
  const [loading, setLoading] = useState(true);
  const URL = `http://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&i=${movieId}&plot=full`;
  useEffect(() => {
    if (!movieId) return;
    fetch(`${URL}`)
      .then((response) => response.json())
      .then((json) => {
        setMovieDetails(json);
        setLoading(false);
      });
  }, [movieId]);

  return loading ? (
    <Loading className="fixed inset-0 flex items-center justify-center"></Loading>
  ) : (
    <div className="bg-blue-650  fixed inset-0 flex items-center justify-center">
      <div className="flex w-4xl relative rounded-lg overflow-hidden bg-red-500/95">
        <button onClick={onClose} className="absolute top-4 right-4">
          close
        </button>
        <div className="w-64 shrink-0">
          <img
            src={movieDetails.Poster}
            alt=""
            className="  w-full h-full object-cover "
          />
        </div>

        <div className="">
          <div className="m-4 ">
            <div className="text-2xl font-bold text-white p-2 m-2">
              {movieDetails.Title}
            </div>
            <div className="text-md m-2 p-2 text-white font-light">
              {movieDetails.Plot}
            </div>
          </div>

          <div className="text-black text-md font-medium flex  m-4   p-2 gap-2">
            <div className="rounded-2xl bg-white px-4">
              {movieDetails.Genre}
            </div>
            <div className="rounded-2xl bg-white px-4">
              {movieDetails.Language}
            </div>
            <div className="rounded-2xl bg-white px-4">
              {movieDetails.imdbRating}
            </div>
            {movieDetails.Type == "series" ? (
              <div className="rounded-2xl bg-white px-4">
                Seasons: {movieDetails.totalSeasons}
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl bg-white p font-medium  text-center m-2">
            <button
              onClick={() => {
                setWatched((watched) => [...watched, movieDetails]);
              }}
            >
              Add To WatchedList
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetailsModal;
