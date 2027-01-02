export const client = { role: "client", name: "Ana Pop", email: "ana@example.com" };
export const staff = [
  { id: 1, role: "staff", name: "Alex" },
  { id: 2, role: "staff", name: "Andrei" },
];
export const hours = ["10:00","10:30","11:00","11:30","14:00","14:30","15:00","16:00"];

export function salonTime() {
  return new Intl.DateTimeFormat("sv-SE", {
    dateStyle: "short", timeStyle: "short", timeZone: "Europe/Bucharest",
  }).format(new Date());
}

export function demoBookings() {
  const date = new Date(salonTime().slice(0,10) + "T12:00Z");
  function nextDay() {
    do { date.setUTCDate(date.getUTCDate() + 1); } while (!date.getUTCDay());
    return date.toISOString().slice(0,10);
  }
  const first = nextDay();
  const second = nextDay();
  return [
    { id: 1, day: first, time: "10:00", service: "Tuns", staff: 1, mine: true },
    { id: 2, day: first, time: "14:30", service: "Fade", staff: 1, name: "Mihai Stan", email: "mihai@example.com" },
    { id: 3, day: second, time: "11:00", service: "Tuns clasic", staff: 1, name: "Dan Marin", email: "dan@example.com" },
    { id: 4, day: nextDay(), time: "16:00", service: "Coafat simplu", staff: 2, mine: true },
  ];
}
