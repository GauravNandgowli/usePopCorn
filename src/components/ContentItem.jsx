function ContentItem({ content, onSelect }) {
  return (
    <li
      key={content.imdbID}
      className="flex justify-start items-center  h-32  border m-2 rounded-sm overflow-hidden"
      onClick={onSelect}
    >
      <div className="w-24 shrink-0">
        <img
          src={content.Poster}
          alt={content.Title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className=" font-bold text-2xl flex m-4 ">{content.Title}</div>
        <div className="flex  m-4 gap-2">
          <span className="bg-red-600 px-3 rounded-2xl text-white">
            {content.Year}
          </span>
          <span className="bg-red-600 px-3 rounded-2xl text-white">
            {content.Type}
          </span>
        </div>
      </div>
    </li>
  );
}

export default ContentItem;
