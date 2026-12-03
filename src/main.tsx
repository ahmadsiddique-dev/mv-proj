import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Doomsday from "./pages/doomsday/page.tsx";
import Dune from "./pages/dune/page.tsx";
import Jumanji from "./pages/jumanji/page.tsx";
import Layout from "./Layout.tsx";

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <App />,
            },
            {
                path: "/doomsday",
                element: <Doomsday />,
            },
            {
                path: "/dune",
                element: <Dune />,
            },
            {
                path: "/jumanji",
                element: <Jumanji />,
            },
        ],
    },
]);

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
