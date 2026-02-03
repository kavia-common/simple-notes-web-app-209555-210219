import React from "react";

// PUBLIC_INTERFACE
export default function App() {
  /** Root component for the Simple Notes SPA. */
  return (
    <div className="appShell">
      <header className="topBar">
        <h1 className="title">Simple Notes</h1>
        <p className="subtitle">React SPA scaffold is working.</p>
      </header>

      <main className="main">
        <section className="card">
          <h2>Next steps</h2>
          <ul>
            <li>Notes CRUD with localStorage persistence</li>
            <li>Search / filter</li>
            <li>Minimal responsive UI</li>
            <li>Tests</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
