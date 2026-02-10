import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { movies, cities } from '../data/movies';

const SearchFilters = ({ onFilterChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCity, setSelectedCity] = useState('');
    const [cityInput, setCityInput] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [showCityDropdown, setShowCityDropdown] = useState(false);
    const [suggestions, setSuggestions] = useState([]);

    const searchRef = useRef(null);
    const cityRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
            if (cityRef.current && !cityRef.current.contains(event.target)) {
                setShowCityDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (searchTerm.trim().length > 0) {
            const filtered = movies.filter(movie =>
                movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                movie.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                movie.language.toLowerCase().includes(searchTerm.toLowerCase())
            ).slice(0, 5);
            setSuggestions(filtered);
            setShowSuggestions(true);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }

        onFilterChange({ searchTerm, selectedCity });
    }, [searchTerm, selectedCity, onFilterChange]);

    const filteredCities = cities.filter(city =>
        city.toLowerCase().includes(cityInput.toLowerCase())
    );

    const handleCitySelect = (city) => {
        setSelectedCity(city);
        setCityInput(city);
        setShowCityDropdown(false);
    };

    const clearCity = () => {
        setSelectedCity('');
        setCityInput('');
    };

    return (
        <div className="search-filters-wrapper">
            <div className="search-container" ref={searchRef}>
                <div className="search-input-box">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Search movies, genres, or languages..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onFocus={() => searchTerm && setShowSuggestions(true)}
                    />
                    {searchTerm && (
                        <X
                            className="clear-icon"
                            size={18}
                            onClick={() => setSearchTerm('')}
                        />
                    )}
                </div>

                <AnimatePresence>
                    {showSuggestions && suggestions.length > 0 && (
                        <motion.div
                            className="suggestions-dropdown"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            {suggestions.map(movie => (
                                <div
                                    key={movie.id}
                                    className="suggestion-item"
                                    onClick={() => {
                                        setSearchTerm(movie.title);
                                        setShowSuggestions(false);
                                    }}
                                >
                                    <img src={movie.poster} alt={movie.title} />
                                    <div className="suggestion-info">
                                        <div className="suggestion-title">{movie.title}</div>
                                        <div className="suggestion-meta">
                                            <span>{movie.genre}</span>
                                            <span>•</span>
                                            <span className="rating">
                                                <Star size={12} fill="currentColor" /> {movie.rating}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="city-container" ref={cityRef}>
                <div className="city-input-box">
                    <MapPin className="city-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Select City"
                        value={cityInput}
                        onChange={(e) => {
                            setCityInput(e.target.value);
                            setShowCityDropdown(true);
                        }}
                        onFocus={() => setShowCityDropdown(true)}
                    />
                    {selectedCity && (
                        <X
                            className="clear-icon"
                            size={18}
                            onClick={clearCity}
                        />
                    )}
                </div>

                <AnimatePresence>
                    {showCityDropdown && (
                        <motion.div
                            className="city-dropdown"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            {filteredCities.length > 0 ? (
                                filteredCities.map(city => (
                                    <div
                                        key={city}
                                        className={`city-item ${selectedCity === city ? 'active' : ''}`}
                                        onClick={() => handleCitySelect(city)}
                                    >
                                        {city}
                                    </div>
                                ))
                            ) : (
                                <div className="no-cities">No cities found</div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SearchFilters;
