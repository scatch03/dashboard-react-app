export async function createSale(payload) {
  await new Promise((res, rej) =>
    setTimeout(() => {
      Math.random() < 0.15 ? rej(new Error("Помилка збереження")) : res();
    }, 800)
  );
  console.log("Sale created", payload);
}
