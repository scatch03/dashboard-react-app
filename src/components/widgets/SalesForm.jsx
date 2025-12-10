import { useActionState } from "react";
import { createSale } from "../../actions/salesActions";
import Input from "../ui/Input";
import Button from "../ui/Button";
import ErrorMessage from "../ui/ErrorMessage";

const initialState = { status: "idle", error: null, message: "" };

export default function SalesForm() {
  const [state, formAction, isPending] = useActionState(
    async (prev, formData) => {
      try {
        const client = formData.get("client");
        const product = formData.get("product");
        const qty = Number(formData.get("qty"));
        const price = Number(formData.get("price"));
        if (!client || !product || !qty || !price) {
          throw new Error("Усі поля обовʼязкові");
        }
        await createSale({ client, product, qty, price });
        return { status: "success", error: null, message: "Продаж додано" };
      } catch (e) {
        return { status: "error", error: e.message, message: "" };
      }
    },
    initialState
  );

  return (
    <div className="widget sales-form">
      <h3>Додати продаж</h3>
      <form action={formAction} className="form-grid">
        <Input name="client" placeholder="Клієнт" />
        <Input name="product" placeholder="Продукт" />
        <Input name="qty" type="number" placeholder="Кількість" />
        <Input name="price" type="number" placeholder="Ціна" />
        <Button type="submit" disabled={isPending}>
          {isPending ? "Збереження..." : "Додати продаж"}
        </Button>
      </form>
      {state.status === "error" && <ErrorMessage text={state.error} />}
      {state.status === "success" && (
        <p className="success-message">{state.message}</p>
      )}
    </div>
  );
}
