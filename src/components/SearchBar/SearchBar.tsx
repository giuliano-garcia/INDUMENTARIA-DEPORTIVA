interface SearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
}

function SearchBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
}: SearchBarProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">

      <input
        type="text"
        placeholder="Buscar productos..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
      />

      <select
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-600"
      >
        <option value="Todas">Todas las categorías</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

    </div>
  );
}

export default SearchBar;