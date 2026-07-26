const SearchBar = ({ value, onChange }) => (
  <div className="input-group">
    <span className="input-group-text bg-white">Search</span>
    <input
      className="form-control"
      type="search"
      placeholder="Name, email, message"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </div>
);

export default SearchBar;
