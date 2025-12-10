
export default function SearchResults({ query, results, selector }) {
  const q = query.toLowerCase();

  return (
    <ul className="search-results">
      {results.slice(0, 10).map((item) => {
        const text = selector(item);
        if (!q) return <li key={item.id}>{text}</li>;
        const idx = text.toLowerCase().indexOf(q);
        let content = text;
        if (idx !== -1) {
          content = (
            <>
              {text.slice(0, idx)}
              <mark>{text.slice(idx, idx + q.length)}</mark>
              {text.slice(idx + q.length)}
            </>
          );
        }
        return <li key={item.id}>{content}</li>;
      })}
    </ul>
  );
}
