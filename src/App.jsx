import React, { useState } from "react";
import Landing from "./Landing.jsx";
import Chat from "./Chat.jsx";

export default function App() {
  const [page, setPage] = useState("home");

  function openAboutSection() {
    setPage("home");
    setTimeout(() => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  }

  return page === "chat" ? (
    <Chat goHome={() => setPage("home")} goAbout={openAboutSection} />
  ) : (
    <Landing openChat={() => setPage("chat")} />
  );
}
