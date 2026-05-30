import { useState } from "react";

export default function App() {
  const [tab, setTab] = useState("home");

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h1>MS Podrška Srbija</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setTab("home")}>Početna</button>{" "}
        <button onClick={() => setTab("health")}>Zdravlje</button>{" "}
        <button onClick={() => setTab("laws")}>Zakoni</button>{" "}
        <button onClick={() => setTab("contact")}>Kontakt</button>
      </div>

      {tab === "home" && (
        <div>
          <h2>Dobrodošli</h2>
          <p>
            Portal za podršku osobama obolelim od multiple skleroze.
          </p>
        </div>
      )}

      {tab === "health" && (
        <div>
          <h2>Zdravstvene smernice</h2>
          <ul>
            <li>Redovne kontrole</li>
            <li>Fizikalna terapija</li>
            <li>Psihološka podrška</li>
          </ul>
        </div>
      )}

      {tab === "laws" && (
        <div>
          <h2>Zakoni i prava</h2>
          <ul>
            <li>Zakon o zdravstvenoj zaštiti</li>
            <li>Zakon o socijalnoj zaštiti</li>
            <li>Prava osoba sa invaliditetom</li>
          </ul>
        </div>
      )}

      {tab === "contact" && (
        <div>
          <h2>Kontakt</h2>
          <input placeholder="Ime" /><br /><br />
          <input placeholder="Email" /><br /><br />
          <textarea placeholder="Poruka"></textarea>
        </div>
      )}
    </div>
  );
}
