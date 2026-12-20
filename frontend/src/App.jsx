import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export default function App() {
  const [apiStatus, setApiStatus] = useState("Sprawdzam połączenie z API…");

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((response) => {
        if (!response.ok) throw new Error("API zwróciło błąd.");
        return response.json();
      })
      .then((data) => setApiStatus(data.status === "ok" ? "Połączono z API" : "API odpowiada"))
      .catch(() => setApiStatus("API niedostępne — uruchom backend w PyCharmie"));
  }, []);

  return (
    <main className="page">
      <section className="card" aria-labelledby="page-title">
        <p className="eyebrow">Projekt inżynierski</p>
        <h1 id="page-title">Redystrybucja nadwyżek żywności</h1>
        <p className="intro">
          Wspólna przestrzeń dla lokali i organizacji pomocowych, które chcą
          lepiej wykorzystać dostępną żywność.
        </p>
        <div className="status" role="status">
          <span className="status-dot" />
          {apiStatus}
        </div>
      </section>
    </main>
  );
}
