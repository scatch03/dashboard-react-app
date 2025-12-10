import { useData } from "../../contexts/DataContext";
import StatsCard from "../../components/widgets/StatsCard";
import LiveSearch from "../../components/widgets/LiveSearch";
import OrdersTable from "../../components/widgets/OrdersTable";
import SalesChart from "../../components/widgets/SalesChart";

export default function Overview() {
  const { orders, products, users, salesData } = useData();

  const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0);
  const totalOrders = orders.length;
  const newUsers = users.filter((u) => u.isActive).length;
  const stockCount = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div className="overview-grid">
      <div className="overview-row stats-row">
        <StatsCard title="Загальний дохід" value={totalRevenue} diff={15} />
        <StatsCard title="Кількість замовлень" value={totalOrders} diff={5} />
        <StatsCard title="Нові користувачі" value={newUsers} diff={-3} />
        <StatsCard title="Товари в наявності" value={stockCount} diff={2} />
      </div>

      <div className="overview-row">
        <LiveSearch items={products} mode="products" />
      </div>

      <div className="overview-row two-cols">
        <OrdersTable initialOrders={orders} />
        <SalesChart salesData={salesData} />
      </div>
    </div>
  );
}
