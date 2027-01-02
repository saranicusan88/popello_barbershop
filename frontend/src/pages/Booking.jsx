import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { priceGroups } from "../priceGroups";
import Calendar from "../components/Calendar";
import { staff as employees, hours, salonTime } from "../demo";
import "../styles/Booking.css";

export default function Booking({ bookings, setBookings }) {
  const navigate = useNavigate();
  const now = salonTime();
  const [employee, choose] = useState();
  const [selected, select] = useState("");
  const [time, setTime] = useState("");
  const [service, setService] = useState(priceGroups[0].services[0][0]);
  const staff = employee ?? employees[0].id;
  const today = now.slice(0,10);
  function available(day) {
    if (new Date(day + "T12:00Z").getUTCDay() === 0) return [];
    return hours.filter(hour => day+" "+hour > now &&
      !bookings.some(b => (b.mine || b.staff === staff) && b.day === day && b.time === hour));
  }
  function firstDay() {
    const d = new Date(today + "T12:00Z");
    while (!available(d.toISOString().slice(0,10)).length) d.setUTCDate(d.getUTCDate()+1);
    return d.toISOString().slice(0,10);
  }
  const day = selected || (staff && firstDay());
  function book() {
    setBookings(rows => [...rows, { id: Date.now(), staff, day, time, service, mine: true }]);
    navigate("/cont", {state:{confirmed:true,day},replace:true});
  }

  return <main className="booking-page" id="continut" tabIndex={-1}>
    <div className="schedule">
      <h1 tabIndex={-1}>Alege data și ora</h1>

        <div className="schedule__options">
          <label className="schedule__choice">Alege frizerul
            <select value={staff} onChange={event => {
              choose(Number(event.target.value)); select(""); setTime("");
            }}>
              {employees.map(person => <option key={person.id} value={person.id}>{person.name}</option>)}
            </select>
          </label>
          <label className="schedule__choice">Alege serviciul
            <select value={service} onChange={event => setService(event.target.value)}>
              {priceGroups.map(group => <optgroup key={group.title} label={group.title}>
                {group.services.map(([name]) => <option key={name}>{name}</option>)}
              </optgroup>)}
            </select>
          </label>
        </div>
        <Calendar day={day} today={today} select={value => { select(value); setTime(""); }}
          unavailable={d => !available(d).length}>
          <div className="schedule__date" aria-live="polite">
            {new Date(day+"T12:00Z").toLocaleDateString("ro-RO",{dateStyle:"full",timeZone:"UTC"})}
          </div>
        </Calendar>
        <div className="schedule__hours">
          <h2>Ore disponibile</h2>
          <div className="schedule__times">
            {hours.map(hour => <button key={hour} disabled={!available(day).includes(hour)}
              aria-pressed={time === hour} onClick={() => setTime(hour)}>{hour}</button>)}
          </div>
          <p>Demo · Ora României. Nu se trimite nicio rezervare reală.</p>
          <button className="button button--booking" disabled={!time} onClick={book}>
            Confirmă în demo
          </button>
        </div>

    </div>
  </main>;
}
