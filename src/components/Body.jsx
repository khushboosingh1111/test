import React, { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import MemeList from "./MemeList";
import ApiCalling from "./Apicalling";

function Body() {
  const { memes, loading } = ApiCalling();
  const [text, setText] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    setFiltered(memes);
  }, [memes]);

  const handleSearch = (e) => setText(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = memes.filter((meme) =>
      meme.name.toLowerCase().includes(text.toLowerCase())
    );
    setFiltered(result);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center gap-4">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-500 border-opacity-75"></div>
        <p className="text-2xl font-bold text-white">Loading memes...</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex flex-col">
      <div className="text-center py-12 md:py-16 px-4">
        <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 mb-3">
          MemeHub
        </h1>
        <p className="text-gray-400 text-lg">Find and search your favorite memes</p>
      </div>

      <div className="flex justify-center px-4 mb-12">
        <SearchBar value={text} onChange={handleSearch} onSubmit={handleSubmit} />
      </div>

      <MemeList list={filtered} />
    </div>
  );
}

export default Body;
