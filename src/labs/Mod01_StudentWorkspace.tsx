import React, { useState } from "react";

type RoutePath = "/" | "/movies" | "/snacks" | "*";

interface NavItem {
  path: RoutePath;
  label: string;
}

interface Movie {
  id: string;
  title: string;
  format: string;
  time: string;
  price: number;
}

interface Snack {
  id: string;
  name: string;
  detail: string;
  price: number;
}

const NAV_ITEMS: NavItem[] = [
  { path: "/", label: "🏠 Home" },
  { path: "/movies", label: "🎬 Movies" },
  { path: "/snacks", label: "🍿 Snacks" },
  { path: "*", label: "❌ Test 404" },
];

const MOVIES: Movie[] = [
  { id: "m1", title: "Neon Horizon", format: "IMAX 3D", time: "07:30 PM", price: 16 },
  { id: "m2", title: "Echoes of Glass", format: "Dolby Atmos", time: "09:15 PM", price: 14 },
  { id: "m3", title: "Midnight Signal", format: "ScreenX", time: "10:45 PM", price: 15 },
];

const SNACKS: Snack[] = [
  { id: "s1", name: "Caramel & Butter Duo", detail: "Large popcorn + 2 sodas", price: 15 },
  { id: "s2", name: "Loaded Nacho Tray", detail: "Warm cheddar + jalapeños", price: 9 },
  { id: "s3", name: "Sweet Cinema Box", detail: "Truffles + cold brew", price: 11 },
];

const SEAT_ROWS = ["A", "B", "C"];
const SEAT_COLS = [1, 2, 3, 4, 5, 6];
const BOOKED_SEATS = new Set(["A3", "B2", "C5"]);

export const Mod01_StudentWorkspace: React.FC = () => {
  // Required route state
  const [currentPage, setCurrentPage] = useState<RoutePath>("/");

  // Connected pass state across Home, Movies, and Snacks
  const [selectedMovie, setSelectedMovie] = useState<Movie>(MOVIES[0]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>(["B3", "B4"]);
  const [selectedSnacks, setSelectedSnacks] = useState<string[]>(["s1"]);

  const openPage = (page: RoutePath) => {
    setCurrentPage(page);
  };

  const toggleSeat = (seat: string) => {
    if (BOOKED_SEATS.has(seat)) return;
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((item) => item !== seat) : [...prev, seat]
    );
  };

  const toggleSnack = (snackId: string) => {
    setSelectedSnacks((prev) =>
      prev.includes(snackId) ? prev.filter((item) => item !== snackId) : [...prev, snackId]
    );
  };

  const ticketTotal = selectedSeats.length * selectedMovie.price;
  const snackTotal = SNACKS.filter((s) => selectedSnacks.includes(s.id)).reduce(
    (sum, s) => sum + s.price,
    0
  );
  const grandTotal = ticketTotal + snackTotal;

  return (
    <div
      style={{
        border: "1px solid #cbd5e1",
        borderRadius: "12px",
        overflow: "hidden",
        backgroundColor: "#ffffff",
      }}
    >
      {/* Top Dark Address Bar matching the reference UI */}
      <div
        style={{
          backgroundColor: "#0f172a",
          color: "#ffffff",
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div
          style={{
            backgroundColor: "#1e293b",
            border: "1px solid #334155",
            borderRadius: "8px",
            padding: "6px 12px",
            fontFamily: "Consolas, monospace",
            fontSize: "13px",
            color: "#38bdf8",
          }}
        >
          cinema.app<strong style={{ color: "#fde047" }}>{currentPage}</strong>
        </div>

        <div style={{ fontSize: "12px", fontWeight: 700, color: "#cbd5e1" }}>
          Pass Total: <span style={{ color: "#fde047" }}>${grandTotal}</span>
        </div>
      </div>

      {/* Navigation Bar with 4 Buttons & Blue Active Highlight */}
      <div
        style={{
          backgroundColor: "#f8fafc",
          borderBottom: "1px solid #e2e8f0",
          padding: "10px 16px",
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
        }}
      >
        {NAV_ITEMS.map((btn) => {
          const isActive = currentPage === btn.path;
          return (
            <button
              key={btn.label}
              type="button"
              onClick={() => openPage(btn.path)}
              style={{
                padding: "7px 14px",
                borderRadius: "8px",
                border: isActive ? "2px solid #2563eb" : "1px solid #cbd5e1",
                backgroundColor: isActive ? "#2563eb" : "#ffffff",
                color: isActive ? "#ffffff" : "#334155",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Active Screen Viewport */}
      <div style={{ padding: "20px" }}>
        {currentPage === "/" && (
          <div
            style={{
              backgroundColor: "#eff6ff",
              border: "1px solid #bfdbfe",
              borderRadius: "10px",
              padding: "18px",
            }}
          >
            <h3 style={{ margin: "0 0 8px 0", color: "#0f172a" }}>
              🎬 Welcome to Cinema Ticket App!
            </h3>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                fontSize: "13px",
                color: "#334155",
                marginBottom: "14px",
              }}
            >
              <span>
                <strong>Movie:</strong> {selectedMovie.title} ({selectedMovie.time})
              </span>
              <span>
                <strong>Seats:</strong>{" "}
                {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
              </span>
              <span>
                <strong>Snacks:</strong> {selectedSnacks.length} selected
              </span>
              <span>
                <strong>Total:</strong> ${grandTotal}
              </span>
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => openPage("/movies")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                See Movies →
              </button>
              <button
                type="button"
                onClick={() => openPage("/snacks")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1px solid #93c5fd",
                  backgroundColor: "#ffffff",
                  color: "#1d4ed8",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Add Snacks →
              </button>
            </div>
          </div>
        )}

        {currentPage === "/movies" && (
          <div
            style={{
              backgroundColor: "#f0fdf4",
              border: "1px solid #bbf7d0",
              borderRadius: "10px",
              padding: "18px",
            }}
          >
            <h3 style={{ margin: "0 0 10px 0", color: "#14532d" }}>
              🎬 Today&apos;s Movie Lineup &amp; Seats
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                gap: "10px",
                marginBottom: "16px",
              }}
            >
              {MOVIES.map((movie) => {
                const picked = selectedMovie.id === movie.id;
                return (
                  <button
                    key={movie.id}
                    type="button"
                    onClick={() => setSelectedMovie(movie)}
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: picked ? "2px solid #2563eb" : "1px solid #86efac",
                      backgroundColor: picked ? "#eff6ff" : "#ffffff",
                      color: "#0f172a",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: "14px" }}>{movie.title}</div>
                    <div style={{ fontSize: "12px", color: "#475569" }}>
                      {movie.format} • {movie.time}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: "13px", color: "#2563eb", marginTop: "4px" }}>
                      ${movie.price} / seat
                    </div>
                  </button>
                );
              })}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "14px" }}>
              {SEAT_ROWS.map((row) => (
                <div key={row} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "18px", fontWeight: 700, fontSize: "12px", color: "#14532d" }}>
                    {row}
                  </span>
                  {SEAT_COLS.map((col) => {
                    const seat = `${row}${col}`;
                    const booked = BOOKED_SEATS.has(seat);
                    const chosen = selectedSeats.includes(seat);
                    return (
                      <button
                        key={seat}
                        type="button"
                        disabled={booked}
                        onClick={() => toggleSeat(seat)}
                        style={{
                          padding: "5px 8px",
                          borderRadius: "6px",
                          border: chosen ? "1px solid #2563eb" : "1px solid #cbd5e1",
                          backgroundColor: booked ? "#e2e8f0" : chosen ? "#2563eb" : "#ffffff",
                          color: booked ? "#94a3b8" : chosen ? "#ffffff" : "#0f172a",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: booked ? "not-allowed" : "pointer",
                        }}
                      >
                        {seat}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#14532d" }}>
                Seats Subtotal: ${ticketTotal}
              </span>
              <button
                type="button"
                onClick={() => openPage("/snacks")}
                style={{
                  padding: "7px 14px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Continue to Snacks →
              </button>
            </div>
          </div>
        )}

        {currentPage === "/snacks" && (
          <div
            style={{
              backgroundColor: "#faf5ff",
              border: "1px solid #e9d5ff",
              borderRadius: "10px",
              padding: "18px",
            }}
          >
            <h3 style={{ margin: "0 0 10px 0", color: "#4c1d95" }}>
              🍿 Cinema Snacks &amp; Combos
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "14px" }}>
              {SNACKS.map((snack) => {
                const added = selectedSnacks.includes(snack.id);
                return (
                  <div
                    key={snack.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "8px",
                      backgroundColor: "#ffffff",
                      border: added ? "2px solid #2563eb" : "1px solid #ddd6fe",
                      borderRadius: "8px",
                      padding: "10px 12px",
                    }}
                  >
                    <div>
                      <strong style={{ color: "#0f172a", fontSize: "14px" }}>{snack.name}</strong>
                      <div style={{ fontSize: "12px", color: "#64748b" }}>{snack.detail}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <strong style={{ color: "#4c1d95" }}>${snack.price}</strong>
                      <button
                        type="button"
                        onClick={() => toggleSnack(snack.id)}
                        style={{
                          padding: "6px 12px",
                          borderRadius: "7px",
                          border: "none",
                          backgroundColor: added ? "#2563eb" : "#e2e8f0",
                          color: added ? "#ffffff" : "#0f172a",
                          fontWeight: 700,
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        {added ? "Added" : "Add"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
              <strong style={{ color: "#4c1d95", fontSize: "14px" }}>
                Total Pass: ${grandTotal}
              </strong>
              <button
                type="button"
                onClick={() => openPage("/")}
                style={{
                  padding: "7px 14px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                View Pass on Home →
              </button>
            </div>
          </div>
        )}

        {currentPage === "*" && (
          <div
            style={{
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: "10px",
              padding: "18px",
            }}
          >
            <h3 style={{ margin: "0 0 6px 0", color: "#991b1b" }}>
              ❌ 404 — Page Not Found
            </h3>
            <p style={{ margin: "0 0 12px 0", fontSize: "14px", color: "#7f1d1d" }}>
              No route matches <code>cinema.app*</code>. Use the button below to return to the home screen.
            </p>
            <button
              type="button"
              onClick={() => openPage("/")}
              style={{
                padding: "7px 14px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#dc2626",
                color: "#ffffff",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              ← Go Back Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Mod01_StudentWorkspace;