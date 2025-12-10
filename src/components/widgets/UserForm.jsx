import { useActionState } from "react";
import { createUser } from "../../actions/userActions";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";
import ErrorMessage from "../ui/ErrorMessage";

const initialState = { status: "idle", error: null, message: "" };

export default function UserForm() {
  const [state, formAction, isPending] = useActionState(
    async (prev, formData) => {
      try {
        const name = formData.get("name");
        const email = formData.get("email");
        const role = formData.get("role");
        if (!name || !email || !role) throw new Error("Усі поля обовʼязкові");
        if (!email.includes("@")) throw new Error("Некоректний email");
        await createUser({ name, email, role });
        return { status: "success", error: null, message: "Користувача додано" };
      } catch (e) {
        return { status: "error", error: e.message, message: "" };
      }
    },
    initialState
  );

  return (
    <div className="widget user-form">
      <h3>Додати користувача</h3>
      <form action={formAction} className="form-grid">
        <Input name="name" placeholder="Імʼя" />
        <Input name="email" placeholder="Email" />
        <Select name="role" defaultValue="user">
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </Select>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Збереження..." : "Додати користувача"}
        </Button>
      </form>
      {state.status === "error" && <ErrorMessage text={state.error} />}
      {state.status === "success" && (
        <p className="success-message">{state.message}</p>
      )}
    </div>
  );
}
