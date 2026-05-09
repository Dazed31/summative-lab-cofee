function SearchBar ({ searchText, onSearchChange }) {
    return (
        <input
            type="text"
            placeholder="Search for coffee..."
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}

            className="Search-bar"
        />
    );
}

export default SearchBar;