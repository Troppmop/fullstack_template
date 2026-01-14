export async function getHello() {
  const res = await fetch("http://127.0.0.1:8000/api/hello");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}
