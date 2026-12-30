export const team = ["staff", "aman", "neha"];
export function initialWorker(id) {
  return id === 123 || id === 126 ? "aman" : id === 125 ? "neha" : "staff";
}
