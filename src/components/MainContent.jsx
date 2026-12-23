import { useState } from 'react';
import './MainContent.css';

export default function MainContent() {
  const [count, setCount] = useState(0);

  return (
    <main className="main-content container">
      <section id="home">
        <h2>Welcome</h2>
        <p>A small site for practising React components, state and styling.</p>
        <button type="button" onClick={() => setCount(count + 1)}>
          Clicked {count} {count === 1 ? 'time' : 'times'}
        </button>
      </section>
      <section id="about">
        <h2>About</h2>
        <p>The page is split into a header, main content and footer, each with its own styles.</p>
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <p>
          Find me on <a href="https://github.com/BhaveshBhardwaj">GitHub</a>.
        </p>
      </section>
    </main>
  );
}
