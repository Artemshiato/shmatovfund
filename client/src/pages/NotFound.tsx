import { useEffect } from "react";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

// Render for unknown routes and for items the server confirmed missing.
// The redirect is irreversible: never render while loading, on other errors, or before auth resolves.
export default function NotFound() {
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    // Full-page navigation: a client-side route change sends no request, so no 404 status.
    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-ivory px-6">
      <div className="text-center">
        <p className="font-serif text-6xl font-light text-gold">404</p>
        <hr className="hairline-strong mx-auto mt-8 w-16" />
        <p className="mt-8">
          <a href="/" className="text-link font-serif text-xl italic text-forest">
            Shmatov Family Fund
          </a>
        </p>
      </div>
    </div>
  );
}
