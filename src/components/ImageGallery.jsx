import React, { useState } from "react";
import axios from "axios";
import "./ImageGallery.css";

const ImageGallery = () => {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false); 

  const handleSearch = () => {
    if (!search.trim()) return;
    
    setLoading(true);
    setSearched(true); 

    axios
      .get(`https://api.unsplash.com/search/photos`, {
        params: {
          page: 1,
          query: search,
          per_page: 12 
        },
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_KEY}`,
        },
      })
      .then((response) => {
        setResults(response.data.results);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro detalhado na requisição da API:", error.response || error);
        setLoading(false);
      });
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setSearch(newValue);
    
    if (newValue.trim() === "") {
      setSearched(false);
      setResults([]);
    }
  };

  return (
    <div className="gallery-container">
      <h2 className="gallery-title">Galeria de Imagens</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Buscar fotos incríveis..."
          className="search-input"
          value={search}
          onChange={handleInputChange}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />

        <button className="search-button" onClick={handleSearch} disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {!loading && searched && results.length === 0 && (
        <div className="no-results">
          Nenhuma imagem encontrada para "{search}".
        </div>
      )}

      <div className="image-grid">
        {!loading && results.map((item) => (
          <div className="image-wrapper" key={item.id}>
            <img 
              src={item.urls.small}
              alt={item.alt_description || "Imagem do Unsplash"} 
              className="gallery-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;