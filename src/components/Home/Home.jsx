
import './Home.css';

function Home({ onLearnMore }) {
  return (
    <section className="home">
      <div className="home-content">
        <p className="home-eyebrow">ОТКРОЙТЕ БОЛЬШЕ</p>

        <h1 className="home-title">
          Всё нужное —
          <br />
          в одном месте
        </h1>

        <p className="home-description">
          Мы соединяем функциональность, выразительный
          <br />
          визуальный язык и внимание к деталям.
        </p>

        <button
          type="button"
          className="btn-primary home-button"
          onClick={onLearnMore}
        >
          Узнать больше
        </button>
      </div>

      <div className="home-visual" aria-hidden="true">
        <div className="home-circle home-circle-blue" />
        <div className="home-circle home-circle-amber" />
        <div className="home-circle home-circle-white" />
      </div>
    </section>
  );
}

export default Home;
