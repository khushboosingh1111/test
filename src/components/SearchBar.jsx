function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex items-center gap-2 md:gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-4 md:px-6 py-3 md:py-4 rounded-full shadow-2xl w-full max-w-3xl hover:bg-white/10 transition-all duration-300"
    >
      <span className="text-xl text-gray-400">🔎</span>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search memes by name..."
        className="bg-transparent w-full text-white placeholder-gray-400 focus:outline-none text-sm md:text-base"
      />

      <button
        type="submit"
        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-full shadow-lg font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
