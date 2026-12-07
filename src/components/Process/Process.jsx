
import { useState } from 'react';
import { processCards } from '../../constants/siteContent';
import './Process.css';

function Process() {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <section className="process">
      <div className="process-grid">
        {processCards.map((card) => (
          <button
            key={card.number}
            type="button"
            className="process-card"
            onClick={() => setSelectedCard(card)}
          >
            <span className="process-number">{card.number}</span>
            <span className="process-title">{card.title}</span>
          </button>
        ))}
      </div>

      <p className="process-variant">ВАРИАНТ 15 / 30</p>

      {selectedCard && (
        <div
          className="process-overlay"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="process-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="process-modal-header">
              <span className="process-modal-label">
                ЭТАП {selectedCard.number}
              </span>

              <button
                type="button"
                className="process-modal-close"
                onClick={() => setSelectedCard(null)}
                aria-label="Закрыть"
              >
                ×
              </button>
            </div>

            <h2 className="process-modal-title">
              {selectedCard.title}
            </h2>

            <p className="process-modal-description">
              {selectedCard.description}
            </p>

            <button
              type="button"
              className="btn-primary process-modal-button"
              onClick={() => setSelectedCard(null)}
            >
              Понятно
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Process;
