import type { Category } from "../../types/category";

interface SearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: Category[];
}

function SearchBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
}: SearchBarProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_240px]">
      <label className="relative block">
        <span className="sr-only">Buscar productos</span>
        <svg
          aria-hidden="true"
          className="absolute left-4 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-stride-muted"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
          viewBox="0 0 24 24"
        >
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <input
          className="h-12 w-full border border-white/10 bg-stride-dark pl-11 pr-4 text-sm text-stride-bone outline-none transition placeholder:text-stride-muted focus:border-stride-lime"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar por nombre..."
          type="search"
          value={search}
        />
      </label>

      <label className="relative block">
        <span className="sr-only">Filtrar por categoría</span>
        <select
          className="h-12 w-full appearance-none border border-white/10 bg-stride-dark px-4 pr-10 text-xs text-stride-bone outline-none transition focus:border-stride-lime"
          onChange={(event) => onCategoryChange(event.target.value)}
          value={category}
        >
          <option value="">Todas las categorías</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stride-gray"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="m7 10 5 5 5-5" />
        </svg>
      </label>
    </div>
  );
}

export default SearchBar;
