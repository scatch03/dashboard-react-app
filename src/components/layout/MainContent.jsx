import Overview from "../../pages/Dashboard/Overview";
import Sales from "../../pages/Dashboard/Sales";
import Users from "../../pages/Dashboard/Users";
import Analytics from "../../pages/Dashboard/Analytics";

export default function MainContent({ section }) {
  return (
    <main className="main-content">
      {section === "overview" && <Overview />}
      {section === "sales" && <Sales />}
      {section === "users" && <Users />}
      {section === "analytics" && <Analytics />}
    </main>
  );
}
