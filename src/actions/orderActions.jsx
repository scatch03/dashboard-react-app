export async function updateOrderStatus(id, status) {
  await new Promise((res, rej) =>
    setTimeout(() => {
      Math.random() < 0.1
        ? rej(new Error("Не вдалося оновити замовлення"))
        : res();
    }, 600)
  );
  console.log("Order updated", id, status);
}
