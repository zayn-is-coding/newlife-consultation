"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 4000,
        style: {
          background: "hsl(var(--card))",
          color: "hsl(var(--card-foreground))",
          border: "1px solid hsl(var(--border))",
          borderRadius: "12px",
          padding: "12px 16px",
          fontSize: "14px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        },
        success: {
          iconTheme: {
            primary: "hsl(142, 76%, 36%)",
            secondary: "hsl(142, 76%, 96%)",
          },
        },
        error: {
          iconTheme: {
            primary: "hsl(0, 84%, 60%)",
            secondary: "hsl(0, 84%, 96%)",
          },
        },
      }}
    />
  );
}
