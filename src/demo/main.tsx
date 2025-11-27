import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { NotoColorEmoji } from "../index";

const emojis = ["📅", "🥹", "😀", "🎉", "❤️", "🚀", "🌈", "🔥", "✨", "👍"];

function App() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <h1>react-noto-color-emoji Demo</h1>

      <section style={{ marginTop: "2rem" }}>
        <h2>Various Sizes</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <NotoColorEmoji emoji="😀" size="16px" />
          <NotoColorEmoji emoji="😀" size="24px" />
          <NotoColorEmoji emoji="😀" size="32px" />
          <NotoColorEmoji emoji="😀" size="48px" />
          <NotoColorEmoji emoji="😀" size="64px" />
        </div>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Emoji Gallery</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          {emojis.map((emoji) => (
            <div
              key={emoji}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <NotoColorEmoji emoji={emoji} size="48px" />
              <span style={{ fontSize: "12px", color: "#666" }}>{emoji}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
