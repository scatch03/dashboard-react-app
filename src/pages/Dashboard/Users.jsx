import { useData } from "../../contexts/DataContext";
import UsersTable from "../../components/widgets/UsersTable";
import UserForm from "../../components/widgets/UserForm";

export default function Users() {
  const { users } = useData();
  
  return (
    <div className="users-grid">
      <UsersTable initialUsers={users} />
      <UserForm />
    </div>
  );
}
