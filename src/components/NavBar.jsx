function NavBar({ query, setQuery, movieList }) {
  return (
    <nav className="flex items-center p-4  gap-4  border-solid border border-black m-2 rounded-sm ">
      <div className="flex-3">
        <img src="/Lumière.png" alt="Lumière logo" className="h-8" />
      </div>
      <div className="flex-4">
        <input
          type="text"
          placeholder="Search movies..."
          className="border-solid border border-black rounded-sm w-full placeholder:text-center focus:outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="flex-3 flex justify-end">
        <p>Total Results Found : {!movieList ? 0 : movieList.length}</p>
      </div>
    </nav>
  );
}

export default NavBar;
