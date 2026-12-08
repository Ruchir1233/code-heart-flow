import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import "./styles.css";
import { getRouter } from "./router";
import { Route as RootRoute } from "./routes/__root";

// The SPA build already has its own index.html. The root route's <html>/<head>/<body>
// shell is only for the server-rendered build; rendering it inside #root makes React
// treat the document element as its own and freezes the page on input focus.
(RootRoute.options as { shellComponent?: unknown }).shellComponent = ({
  children,
}: {
  children: React.ReactNode;
}) => <>{children}</>;

const router = getRouter();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);