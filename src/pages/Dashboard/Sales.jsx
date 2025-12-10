import { useData } from "../../contexts/DataContext";
import SalesForm from "../../components/widgets/SalesForm";
import TopProducts from "../../components/widgets/TopProducts";

export default function Sales() {
  const { products } = useData();
  return (
    <div className="sales-grid">
      <SalesForm />
      <TopProducts products={products} />
    </div>
  );
}
