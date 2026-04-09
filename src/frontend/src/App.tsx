import { RouterProvider, createRouter } from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { useState } from "react";
import { SplashScreen } from "./components/ui/SplashScreen";
import { routeTree } from "./routes";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Skip splash screen entirely for /admin path so admins see the PIN gate immediately
const isAdminPath =
  window.location.pathname === "/admin" ||
  window.location.pathname.startsWith("/admin/");

export default function App() {
  const [showSplash, setShowSplash] = useState(!isAdminPath);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {showSplash ? (
        <SplashScreen onComplete={() => setShowSplash(false)} />
      ) : (
        <RouterProvider router={router} />
      )}
    </ThemeProvider>
  );
}
