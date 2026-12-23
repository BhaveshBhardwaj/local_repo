import './Header.css';

export default function Header() {
  return (
    <header className="app-header">
      <div className="container">
        <h1>My Simple React Website</h1>
        <nav aria-label="Main">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
