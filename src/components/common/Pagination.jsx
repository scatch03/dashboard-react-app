
export default function Pagination({ page, total, pageSize, onPageChange }) {
  const pages = Math.ceil(total / pageSize);
  if (pages <= 1) return null;

  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        «
      </button>
      <span>
        {page} / {pages}
      </span>
      <button
        disabled={page === pages}
        onClick={() => onPageChange(page + 1)}
      >
        »
      </button>
    </div>
  );
}
