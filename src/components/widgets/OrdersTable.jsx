import { useState } from "react";
import { useOptimisticOrder } from "../../hooks/useOptimisticOrder";
import Pagination from "../common/Pagination";

const statuses = ["pending", "processing", "completed", "cancelled"];

export default function OrdersTable({ initialOrders }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { orders, changeStatus } = useOptimisticOrder(initialOrders);

  const filtered = orders.filter((o) =>
    statusFilter === "all" ? true : o.status === statusFilter
  );

  const start = (page - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  return (
    <div className="widget orders-table">
      <h3>Останні замовлення</h3>
      <div className="table-filters">
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">Всі</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Клієнт</th>
            <th>Продукт</th>
            <th>Сума</th>
            <th>Статус</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {pageItems.map((o) => (
            <tr key={o.id} className={o._optimistic ? "optimistic" : ""}>
              <td>{o.id}</td>
              <td>{o.customer}</td>
              <td>{o.product}</td>
              <td>{o.amount}</td>
              <td>{o.status}</td>
              <td>
                <select
                  value={o.status}
                  onChange={(e) => changeStatus(o.id, e.target.value)}
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
          {pageItems.length === 0 && (
            <tr>
              <td colSpan={6}>Немає замовлень</td>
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
