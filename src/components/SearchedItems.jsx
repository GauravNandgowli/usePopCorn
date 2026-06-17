import ContentItem from "./ContentItem";
function SearchedItems({ movieList, setSelectID }) {
  return (
    <div className="border rounded-sm   w-[40%] ">
      <ul>
        {movieList
          ? movieList.map((movie) => {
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
    </div>
  );
}

export default SearchedItems;
