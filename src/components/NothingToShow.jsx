function NothingToShow({ children }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8">
      <div className="text-5xl">🎬</div>
      <p className="text-lg font-medium text-gray-600">{children}</p>
    </div>
  );
}

export default NothingToShow;
