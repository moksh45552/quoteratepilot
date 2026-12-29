import Link from "@/components/link";
export default function NotFound() {
  return (
    <div className="error-page">
      <span className="eyebrow">404 · A QUICK COURSE CORRECTION</span>
      <h1>Let’s get you back on track.</h1>
      <p>
        This page isn’t available. Find a completed guide or explore our free
        tools.
      </p>
      <Link className="button" href="/">
        Back to home
      </Link>
    </div>
  );
}
