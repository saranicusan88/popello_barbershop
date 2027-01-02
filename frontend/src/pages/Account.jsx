import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Calendar from "../components/Calendar";
import { client, staff as employees, salonTime } from "../demo";

function Login({ setUser }) {
  const booking = useLocation().pathname === "/programare";
  const navigate = useNavigate();
  function enter(profile) {
    setUser(profile);
    navigate(booking && profile.role === "client" ? "/programare" : "/cont", { replace: true });
  }
  return <section className="account-panel login">
    <h1 tabIndex={-1}>Intră în cont</h1>
    <p>Alege un rol pentru demo. Programările sunt fictive și se resetează la reîncărcarea paginii.</p>
    <div className="demo-roles">
      <button className="button button--booking" onClick={() => enter(client)}>Client · {client.name}</button>
      {employees.map(person => <button className="button" key={person.id}
        onClick={() => enter(person)}>Angajat · {person.name}</button>)}
    </div>
  </section>;
}

function Agenda({ user, setUser, bookings, setBookings }) {
  const staff = user.role === "staff";
  const now = salonTime();
  const rows = bookings.filter(row => staff ? row.staff === user.id : row.mine)
    .map(row => {
      const person = staff ? (row.mine ? client : row) : employees.find(item => item.id === row.staff);
      return { ...row, name: person.name, email: person.email };
    })
    .sort((a,b) => (a.day + a.time).localeCompare(b.day + b.time));
  const { state } = useLocation();
  const [selected, select] = useState(state?.day || "");
  const [mode, change] = useState("Lună");
  const [message, notify] = useState(state?.confirmed ? "Programare adăugată în demo." : "");
  const navigate = useNavigate();
  const today = now.slice(0,10);
  const day = selected || rows.find(row => row.day >= today)?.day || today;

  function cancel(row) {
    if (!window.confirm("Anulezi programarea pentru " + row.service + " la ora " + row.time + "?")) return;
    select(day);
    setBookings(items => items.filter(item => item.id !== row.id));
    notify("Programare anulată în demo.");
  }

  function logout() {
    setUser(null);
    navigate("/cont", {replace:true});
  }

  const list = rows.filter(row => row.day === day);
  return <section className="account-panel">
    <div className="account-header">
      <div>
        <p>Demo · {staff ? "Angajat" : "Client"} · {user.name}</p>
        <h1 tabIndex={-1}>Programările mele</h1>
      </div>
      <button className="text-button" onClick={logout}>Schimbă rolul</button>
    </div>
    <div role="status">{message}</div>

      <div className="calendar-tools">
        {staff && ["Lună","Săptămână","Zi"].map(value =>
          <button key={value} aria-pressed={mode === value} onClick={() => change(value)}>{value}</button>)}
        <button onClick={() => select(today)}>Astăzi</button>
        {!staff && <Link className="button" to="/programare">Programare nouă</Link>}
      </div>
      <div className="account-grid">
        <div>
          <Calendar day={day} today={today} select={select} rows={rows} mode={mode}/>
          {mode !== "Zi" && <p>Punctul marchează zilele cu programări. Selectează ziua pentru detalii.</p>}
        </div>
        <section className="agenda" tabIndex={-1}>
          <h2 aria-live="polite">{new Date(day + "T12:00Z").toLocaleDateString("ro-RO", {dateStyle:"full",timeZone:"UTC"})}</h2>
          {list.length > 0 && <p>{list.length === 1 ? "O programare" : `${list.length} programări`}</p>}
          {list.length === 0 && <p>Nicio programare în această zi.</p>}
          {list.map(row => <article key={row.id}>
            <strong>{row.time} · {row.service}</strong>
            <p>{staff ? "Client" : "Frizer"} · {row.name}</p>
            {staff && <a href={"mailto:" + row.email}>{row.email}</a>}
            {!staff && row.day+" "+row.time > now &&
              <button onClick={() => cancel(row)}>Anulează programarea de la {row.time}</button>}
          </article>)}
        </section>
      </div>
      {rows.length > 0 && <details>
        <summary>Toate programările ({rows.length})</summary>
        {rows.map(row => <button key={row.id} onClick={() => {
          select(row.day);
          document.querySelector(".agenda").focus();
        }}>{row.day.split("-").reverse().join(".")} · {row.time} · {row.name} · {row.service}</button>)}
      </details>}

  </section>;
}

export default function Account(props) {
  return <main className="booking-page account" id="continut" tabIndex={-1}>
    {props.user ? <Agenda {...props}/> : <Login setUser={props.setUser}/>}
  </main>;
}
