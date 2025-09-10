// src/components/common/SearchBar/SearchBar.jsx
const SearchBar = () => {
  return (
    <div className="relative mr-4">
      <input
        type="text"
        placeholder="Search..."
        className="pl-10 pr-4 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <span className="absolute left-3 top-2.5">🔍</span>
    </div>
  )
}

export default SearchBar