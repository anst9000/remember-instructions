type SearchSectionProps = {
  query: string;
  onChange: (evnt: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
};

const SearchSection = ({ query, onChange, onClear }: SearchSectionProps) => {
  return (
    <div className="input-container search-container">
      <input
        type="text"
        className="vt323-regular"
        value={query}
        onChange={onChange}
        placeholder="Type to search"
      />
      {query && (
        <button type="button" className="clear-btn" onClick={onClear}>
          ✖
        </button>
      )}
    </div>
  );
};

export default SearchSection;
