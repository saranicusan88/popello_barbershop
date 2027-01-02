const dateOf = day => new Date(day + "T12:00:00Z");
const key = date => date.toISOString().slice(0, 10);
const format = (day, options) => dateOf(day).toLocaleDateString("ro-RO", { ...options, timeZone: "UTC" });
const plus = (day, n) => {
  const d = dateOf(day);
  d.setUTCDate(d.getUTCDate() + n);
  return key(d);
};

export default function Calendar({ day, today, select, mode = "Lună", rows = [], unavailable, children }) {
  const month = day.slice(0, 7) + "-01";
  const offset = value => (dateOf(value).getUTCDay() + 6) % 7;
  const start = mode === "Lună" ? month : mode === "Zi" ? day : plus(day, -offset(day));
  const shift = n => {
    const d = dateOf(month);
    d.setUTCMonth(d.getUTCMonth() + n);
    return key(d);
  };
  const end = mode === "Lună" ? shift(1) : plus(start, mode === "Zi" ? 1 : 7);
  const title = mode === "Lună" ? format(month, { month: "long", year: "numeric" })
    : mode === "Zi" ? format(day, { dateStyle: "long" })
    : format(start, {dateStyle:"short"}) + " – " + format(plus(end,-1), {dateStyle:"short"});
  const dates = [];
  for (let d = start; d < end; d = plus(d,1)) dates.push(d);
  function move(n) {
    if (mode !== "Lună") return select(plus(day, n * dates.length));
    const target = shift(n);
    if (!unavailable) return select(target);
    for (let d = target; d < shift(n+1); d = plus(d,1)) {
      if (!unavailable(d)) return select(d);
    }
    select(target);
  }

  return (
    <div className="schedule__calendar">
      <div className="schedule__month">
        <button aria-label="Perioada precedentă" disabled={!!unavailable && month <= today} onClick={() => move(-1)}>‹</button>
        <h2 aria-live="polite">{title}</h2>
        <button aria-label="Perioada următoare" onClick={() => move(1)}>›</button>
      </div>
      {mode !== "Zi" && <div className="schedule__days">
        {["Lu","Ma","Mi","Jo","Vi","Sâ","Du"].map(label => <span key={label}>{label}</span>)}
        {dates.map((d,i) => {
          const count = rows.filter(row => row.day === d).length;
          return <button key={d} className={count ? "has-bookings" : undefined} style={!i ? {gridColumnStart: offset(d)+1} : undefined}
            aria-label={format(d,{dateStyle:"full"})}
            aria-description={count ? "Programări: " + count : undefined}
            aria-pressed={day === d} aria-current={d === today ? "date" : undefined}
            disabled={unavailable?.(d)} onClick={() => select(d)}>
            {Number(d.slice(-2))}
          </button>;
        })}
      </div>}
      {children}
    </div>
  );
}
