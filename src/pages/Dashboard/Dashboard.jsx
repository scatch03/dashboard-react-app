import Header from "../../components/layout/Header";
import Sidebar from "../../components/layout/Sidebar";
import MainContent from "../../components/layout/MainContent";
import { useFilters } from "../../contexts/FilterContext";

export default function Dashboard() {
  const { section } = useFilters();

  return (
    <div className="dashboard-root">
      <Header />
      <div className="dashboard-body">
        <Sidebar />
        <MainContent section={section} />
      </div>
    </div>
  );
}
