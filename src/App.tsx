import { Button } from './components/Button';
import './App.css';

function App() {
  return (
    <main className="demo">
      <h1>Tech Express — бібліотека компонентів</h1>

      <section className="demo-section" aria-labelledby="button-title">
        <h2 id="button-title">Button</h2>

        <h3>Варіанти</h3>
        <div className="demo-row">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
        </div>

        <h3>Розміри</h3>
        <div className="demo-row">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>

        <h3>Стани</h3>
        <div className="demo-row">
          <Button disabled>Disabled</Button>
          <Button loading>Завантаження…</Button>
        </div>
      </section>
    </main>
  );
}

export default App;