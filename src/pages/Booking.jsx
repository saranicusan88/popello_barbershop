import { useState } from "react";
import alexPhoto from "../assets/popello2.png";
import { priceGroups } from "../priceGroups.js";
import "../styles/Booking.css";

const hours = ["10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "16:00"];
const barbers = [
  { name: "Alex", photo: alexPhoto },
  { name: "Andrei", demo: true },
];
const weekdays = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];
const pad = (n) => String(n).padStart(2, "0");
const dateKey = (d) => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");

function label(date, options) {
  const text = date.toLocaleDateString("ro-RO", options);
  return text[0].toUpperCase() + text.slice(1);
}

function firstDay() {
  const day = new Date();
  day.setDate(day.getDate() + 1);
  if (day.getDay() === 0) day.setDate(day.getDate() + 1);
  return day;
}

export default function Booking() {
  const [date, setDate] = useState(firstDay);
  const month = new Date(date.getFullYear(), date.getMonth(), 1);
  const [time, setTime] = useState("14:30");
  const [service, setService] = useState(priceGroups[0].services[0][0]);
  const [barber, setBarber] = useState(barbers[0]);
  const [showSummary, setShowSummary] = useState(false);
  const today = new Date();
  const year = month.getFullYear();
  const index = month.getMonth();
  const count = new Date(year, index + 1, 0).getDate();
  const offset = (month.getDay() + 6) % 7;
  const fullDate = label(date, { weekday: "long", day: "numeric", month: "long" });

  function available(day, hour) {
    if (day.getDay() === 0) return false;
    const [h, m] = hour.split(":");
    return new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m) > today;
  }

  function firstAvailable(direction) {
    const next = new Date(year, index + direction, 1);
    if (next < today) next.setDate(today.getDate());
    while (!available(next, hours.at(-1))) next.setDate(next.getDate() + 1);
    return next;
  }

  function changeMonth(direction) {
    setDate(firstAvailable(direction));
    setTime(null);
    setShowSummary(false);
  }

  return (
    <main className="booking-page">
      <div className="schedule">
        <h1>Alege data și ora</h1>
        <div className="schedule__options">
          <div className="schedule__service">
            {barber.photo ? (
              <img src={barber.photo} alt="" />
            ) : (
              <span className="schedule__initial" aria-hidden="true">{barber.name[0]}</span>
            )}
            <label className="schedule__choice">
              Alege frizerul
              <select value={barber.name} onChange={(event) => {
                setBarber(barbers.find(item => item.name === event.target.value));
                setShowSummary(false);
              }}>
                {barbers.map(({ name, demo }) => (
                  <option key={name} value={name}>{name}{demo && " (exemplu)"}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="schedule__choice">
            Alege serviciul
            <select value={service} onChange={(event) => {
              setService(event.target.value);
              setShowSummary(false);
            }}>
              {priceGroups.map(({ title, services }) => (
                <optgroup key={title} label={title}>
                  {services.map(([name]) => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        </div>
        <div className="schedule__calendar">
          <div className="schedule__date" aria-live="polite">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M7 2v6m10-6v6M3 10h18" />
            </svg>
            {fullDate}
          </div>
          <div className="schedule__month">
            <button aria-label="Luna precedentă" disabled={month <= today || firstAvailable(-1) >= month}
              onClick={() => changeMonth(-1)}>‹</button>
            <h2 aria-live="polite">{label(month, { month: "long", year: "numeric" })}</h2>
            <button aria-label="Luna următoare" onClick={() => changeMonth(1)}>›</button>
          </div>
          <div className="schedule__days">
            {weekdays.map(name => <span key={name}>{name}</span>)}
            {Array.from({ length: count }, (_, i) => {
              const day = new Date(year, index, i + 1);
              return (
                <button
                  key={dateKey(day)}
                  style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
                  aria-label={label(day, { dateStyle: "full" })}
                  aria-pressed={dateKey(day) === dateKey(date)}
                  disabled={!available(day, hours.at(-1))}
                  onClick={() => { setDate(day); setTime(null); setShowSummary(false); }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
        <div className="schedule__hours">
          <h2>Ore disponibile</h2>
          <div className="schedule__times">
            {hours.map(hour => (
              <button key={hour} disabled={!available(date, hour)}
                aria-pressed={time === hour} onClick={() => { setTime(hour); setShowSummary(false); }}>
                {hour}
              </button>
            ))}
          </div>
          <p>Orele sunt orientative. Programarea se confirmă telefonic.</p>
          {showSummary ? (
            <div className="schedule__date" role="status">
              {service} cu {barber.name} · {fullDate}, ora {time}. Rezervarea nu a fost trimisă.
            </div>
          ) : (
            <button className="button button--booking" disabled={!time}
              onClick={() => setShowSummary(true)}>Continuă</button>
          )}
        </div>
      </div>
    </main>
  );
}
