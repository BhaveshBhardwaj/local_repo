import './Footer.css';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="container">
        <p>© {new Date().getFullYear()} My Simple React Website. All rights reserved.</p>
      </div>
    </footer>
  );
}
