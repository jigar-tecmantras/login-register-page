import React, { useState } from "react";
import AuthCard from "./components/AuthCard";
import StatusBanner from "./components/StatusBanner";

const heroCopy = {
  login: {
    title: "Welcome back!",
    description: "Use your credentials to unlock your workspace and keep your data synced."
  },
  register: {
    title: "Create your account",
    description: "Register with a strong password so you can securely manage your activity."
  }
};

function App() {
  const [mode, setMode] = useState("login");
  const [status, setStatus] = useState(null);

  const handleSubmit = (submittedMode, values) => {
    setStatus({
      variant: "success",
      message:
        submittedMode === "login"
          ? `Welcome back, ${values.email}! Your dashboard is waiting.`
          : `Great to see you, ${values.email}! We saved your preferences.`
    });
  };

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <p className="app-shell__eyebrow">Secure workspace</p>
        <h1>Authentication space</h1>
        <p>
          Toggle between login and register flows, inspect the inline validation, and
          experience how the interface responds.
        </p>
      </header>
      <main className="app-shell__main">
        <AuthCard
          mode={mode}
          hero={heroCopy[mode]}
          onModeChange={(nextMode) => {
            setMode(nextMode);
            setStatus(null);
          }}
          onSubmit={handleSubmit}
        />
        {status && <StatusBanner variant={status.variant} message={status.message} />}
      </main>
    </div>
  );
}

export default App;
