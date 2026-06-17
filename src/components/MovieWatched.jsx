import ContentItem from "./ContentItem";
function MovieWatched({ setSelectID, watched }) {
  return (
    <div className=" border rounded-sm w-[40%]  ">
      {
        <ul>
          {watched
            ? watched.map((movie) => {
                return (
                  <ContentItem
                    content={movie}
                    onSelect={() => {
                      setSelectID(movie.imdbID);
                    }}
                  ></ContentItem>
                );
              })
            : "no movies"}
        </ul>
      }
    </div>
  );
}

export default MovieWatched;
