import { Link } from "react-router-dom";

import "../styles/pages/NotFound.css";

function NotFound() {
  return (
    <main className="page not-found-page">
      <div className="page-inner not-found-content">
        <p className="not-found-code">404</p>

        <h1>Page not found.</h1>

        <p>
          You picked a bad time to get lost, friend. 
          If only there was some way to get back on track...
        </p>

        <Link to="/" className="button-link">
          Return Home
        </Link>
      </div>
    </main>
  );
}

export default NotFound;