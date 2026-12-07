
import { sectionData } from '../../constants/siteContent';
import './Sections.css';

function Sections({ sectionId, onBackHome }) {
  const content = sectionData[sectionId];

  if (!content) {
    return null;
  }

  return (
    <section className="sections">
      <p className="sections-eyebrow">{content.eyebrow}</p>

      <h1 className="sections-title">{content.title}</h1>

      <p className="sections-description">
        {content.description}
      </p>

      <button
        type="button"
        className="btn-primary sections-button"
        onClick={onBackHome}
      >
        Вернуться на главную
      </button>
    </section>
  );
}

export default Sections;
