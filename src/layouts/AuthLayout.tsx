// src/layouts/AuthLayout.tsx
import { Outlet, Navigate } from "react-router";
import styles from "./AuthLayout.module.scss"; // Optional SCSS module for layout

export const AuthLayout = () => {
  // Optional: You can check auth status right here!
  const isAuthenticated = false; // Replace with your actual auth hook/state

  if (isAuthenticated) {
    // If they are already logged in, redirect them away from login/register pages
    return <Navigate to="/" replace />;
  }

  return (
    <div className={styles.authContainer}>
      {/* Visual sidebar or branding wrapper common to all auth pages */}
      <aside className={styles.sidebar}>
        <h1>Welcome to the App</h1>
        <p>Join millions of users today.</p>
      </aside>

      {/* The main form section */}
      <main className={styles.authContent}>
        {/* 👇 React Router will inject <Login /> or <Register /> exactly here 👇 */}
        <Outlet /> 
      </main>
    </div>
  );
};