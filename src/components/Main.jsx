import SearchedItems from "./SearchedItems";
import MovieWatched from "./MovieWatched";
import MovieDetailsModal from "./MovieDetailsModal";

function Main({ movieList, setSelectID, selectID, watched, setWatched }) {
  return (
    <div className=" p-2 flex justify-center flex-1 gap-2  ">
      <SearchedItems
        movieList={movieList}
        setSelectID={setSelectID}
      ></SearchedItems>

      <MovieWatched setSelectID={setSelectID} watched={watched}></MovieWatched>
      {selectID && (
        <MovieDetailsModal
          movieId={selectID}
          onClose={() => setSelectID(null)}
          setWatched={setWatched}
        />
      )}
    </div>
  );
}

export default Main;
