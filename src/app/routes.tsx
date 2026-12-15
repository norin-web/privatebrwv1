import { createBrowserRouter, createHashRouter, Link, type RouteObject } from "react-router-dom";
import Root from "./Root";
import Home from "./pages/Home";
import AppPage from "./pages/App";
import About from "./pages/About";
import Support from "./pages/Support";
import Contact from "./pages/Contact";
import LegalPage from "./components/LegalPage";

function NotFound() {
  return <section className="container not-found"><h1>Page not found</h1><p>We couldn't find the page you're looking for.</p><Link className="download" to="/">Back to Home</Link></section>;
}

const routes: RouteObject[] = [{
  path: "/", element: <Root />, children: [
    { index: true, element: <Home /> },
    { path: "app", element: <AppPage /> },
    { path: "about", element: <About /> },
    { path: "support", element: <Support /> },
    { path: "contact", element: <Contact /> },
    { path: "feedback", element: <Contact /> },
    { path: "privacy", element: <LegalPage document="privacy" /> },
    { path: "terms", element: <LegalPage document="terms" /> },
    { path: "*", element: <NotFound /> },
  ],
}];

export const router = window.location.protocol === "file:"
  ? createHashRouter(routes)
  : createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });
