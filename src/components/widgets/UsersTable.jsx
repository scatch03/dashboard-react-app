import { useState } from "react";
import { useDeferredSearch } from "../../hooks/useDeferredSearch";
import Pagination from "../common/Pagination";
import Input from "../ui/Input";
import LoadingSpinner from "../ui/LoadingSpinner";

export default function UsersTable({ initialUsers }) {
  const [activityFilter, setActivityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const selector = (u) => u.name;

  const { query, setQuery, results, isPending } = useDeferredSearch(
    initialUsers,
    selector
  );

  let filtered = results.filter((u) => {
    if (activityFilter === "active") return u.isActive;
    if (activityFilter === "inactive") return !u.isActive;
    return true;
  });

  filtered.sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "registered")
      return new Date(a.registeredAt) - new Date(b.registeredAt);
    if (sortBy === "activity")
      return new Date(b.lastActivity) - new Date(a.lastActivity);
    return 0;
  });

  const start = (page - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  return (
    <div className="widget users-table">
      <h3>Користувачі</h3>
      <div className="users-filters">
        <Input
          placeholder="Пошук по імені..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
        <select
          value={activityFilter}
          onChange={(e) => {
            setActivityFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">Всі</option>
          <option value="active">Активні</option>
          <option value="inactive">Неактивні</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setPage(1);
          }}
        >
          <option value="name">Імʼя</option>
          <option value="registered">Дата реєстрації</option>
          <option value="activity">Активність</option>
        </select>
      </div>
      {isPending && (
        <div className="search-loading">
          <LoadingSpinner size={16} /> Оновлення результатів...
        </div>
      )}
      <table>
        <thead>
          <tr>
            <th>Імʼя</th>
            <th>Email</th>
            <th>Роль</th>
            <th>Активний</th>
          </tr>
        </thead>
        <tbody>
          {pageItems.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.isActive ? "Так" : "Ні"}</td>
            </tr>
          ))}
          {pageItems.length === 0 && (
            <tr>
              <td colSpan={4}>Немає користувачів</td>
            </tr>
          )}
        </tbody>
      </table>
      <Pagination
        page={page}
        total={filtered.length}
        pageSize={pageSize}
        onPageChange={setPage}
      />
    </div>
  );
}
