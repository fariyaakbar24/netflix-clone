import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page">

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <Link to="/" className="primary-btn">
        Go Back Home
      </Link>

    </section>
  );
}

export default NotFound;