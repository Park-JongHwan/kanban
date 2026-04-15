"use client";

import { useState, useEffect } from "react";
import KanbanBoard from "@/components/kanban-board";
import LoginPage from "@/components/login-page";

export default function Home() {
  const [authData, setAuthData] = useState<{ token: string; username: string } | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedAuth = localStorage.getItem("kanban_auth");
    const timeoutId = setTimeout(() => {
      if (savedAuth) {
        setAuthData(JSON.parse(savedAuth));
      }
      setIsReady(true);
    }, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  const handleLoginSuccess = (token: string, username: string) => {
    const data = { token, username };
    setAuthData(data);
    localStorage.setItem("kanban_auth", JSON.stringify(data));
  };

  const handleLogout = () => {
    setAuthData(null);
    localStorage.removeItem("kanban_auth");
  };

  if (!isReady) return null;

  if (!authData) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <main className="h-screen w-full overflow-hidden">
      <KanbanBoard onLogout={handleLogout} username={authData.username} />
    </main>
  );
}
