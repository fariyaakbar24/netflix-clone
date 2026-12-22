import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

function Landing() {
  return (
    <section className="page landing">

      <h1 className="brand-heading">
        NETFLIX
      </h1>

      <h2>
        Unlimited movies, TV shows and more
      </h2>

      <p>
        Discover your next favourite movie.
      </p>

      <Link to="/register" className="primary-btn">
        Get Started
        <ChevronRight size={22} />
      </Link>

    </section>
  );
}

export default Landing;