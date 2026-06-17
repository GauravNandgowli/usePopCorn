function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 h-full w-full fixed inset-0 ">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500"></div>
      <p className="text-gray-600">Loading movies...</p>
    </div>
  );
}

export default Loading;
