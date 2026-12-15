import { Button } from "@/components/Button";
import { ArrowRightIcon } from "@/components/Icons";

export function NotFound({ onNavigate }) {
  function handleHome(event) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate("/");
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="notfound-wrap reveal-up">
          <p className="eyebrow">
            <span className="eyebrow-index">404</span>
            <span>Route Not Found</span>
          </p>
          <h1 className="notfound-code" style={{ marginTop: "0.75rem" }}>
            404
          </h1>
          <p className="page-lead">
            The page you requested does not exist on this portfolio. Use the
            navigation bar or return to the home page.
          </p>
          <div className="hero-actions" style={{ marginTop: "2rem" }}>
            <Button href="/" onClick={handleHome} variant="primary">
              <span>Back to Home</span>
              <ArrowRightIcon />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
