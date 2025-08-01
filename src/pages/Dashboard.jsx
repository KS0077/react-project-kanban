import React from "react";
import { useSelector } from "react-redux";
export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  return (
    <div className="p-6 text-2xl font-bold">
      <h2>Dashboard</h2>
      <div>Welcome, {user?.username}!</div>
    </div>
  );
}
