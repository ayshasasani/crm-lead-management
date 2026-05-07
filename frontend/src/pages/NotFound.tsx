import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="app-page">
      <section className="card">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/dashboard">Go to dashboard</Link>
      </section>
    </main>
  );
}

export default NotFound;
