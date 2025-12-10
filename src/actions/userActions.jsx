export async function createUser(payload) {
  await new Promise((res, rej) =>
    setTimeout(() => {
      Math.random() < 0.1 ? rej(new Error("Помилка створення користувача")) : res();
    }, 700)
  );
  console.log("User created", payload);
}
