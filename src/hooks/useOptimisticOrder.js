import { useOptimistic, useState } from "react";

export function useOptimisticOrder(initialOrders) {
  const [orders, setOrders] = useState(initialOrders);

  const [optimisticOrders, updateOptimistic] = useOptimistic(
    orders,
    (currentOrders, { id, nextStatus }) =>
      currentOrders.map((o) =>
        o.id === id ? { ...o, status: nextStatus, _optimistic: true } : o
      )
  );

  async function changeStatus(id, nextStatus) {
    updateOptimistic({ id, nextStatus });

    try {
      await new Promise((res, rej) =>
        setTimeout(() => {
          Math.random() < 0.15 ? rej(new Error("Помилка сервера")) : res();
        }, 700)
      );
      setOrders((prev) =>
        prev.map((o) =>
          o.id === id ? { ...o, status: nextStatus, _optimistic: false } : o
        )
      );
    } catch (e) {
      alert("Не вдалося оновити статус: " + e.message);
      setOrders((prev) => [...prev]);
    }
  }

  return { orders: optimisticOrders, changeStatus };
}
