export async function generateAccessPassword(qtyNumber = 13) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#$%!%&()-_[}~:><?/]=+0123456789";
  let password = "";

  for (let i = 0; i < qtyNumber; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  return password;
}
