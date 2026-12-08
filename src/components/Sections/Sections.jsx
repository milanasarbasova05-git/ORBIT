import { sectionData } from '../../constants/siteContent';
import './Sections.css';

function Sections({ sectionId, onBackHome }) {
  const content = sectionData[sectionId];

  const pageContent = content || {
    eyebrow: 'ОШИБКА 404',
    title: 'Страница не найдена',
    description:
      'К сожалению, такой страницы не существует. Возможно, адрес был введён неправильно.',
  };

  return (
    <section className="sections">
      <p className="sections-eyebrow">
        {pageContent.eyebrow}
      </p>

      <h1 className="sections-title">
        {pageContent.title}
      </h1>

      <p className="sections-description">
        {pageContent.description}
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
