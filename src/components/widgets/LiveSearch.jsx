import { useDeferredSearch } from "../../hooks/useDeferredSearch";
import Input from "../ui/Input";
import LoadingSpinner from "../ui/LoadingSpinner";
import SearchResults from "../common/SearchResults";

export default function LiveSearch({ items, mode }) {
  const selector = (item) => mode === "products" ? item.name : item.name || item.email;
  const { query, setQuery, results, isPending } = useDeferredSearch(items,selector);

  return (
    <div className="widget live-search">
      <h3>Live пошук {mode === "products" ? "продуктів" : "користувачів"}</h3>
      <Input
        value={query}
        placeholder="Введіть текст для пошуку..."
        onChange={(e) => setQuery(e.target.value)}
      />
      {isPending && (
        <div className="search-loading">
          <LoadingSpinner size={16} /> Завантаження результатів...
        </div>
      )}
      <SearchResults query={query} results={results} selector={selector} />
    </div>
  );
}
