
import './Header.css';
import { navigationItems } from '../../constants/siteContent';

function Header({ currentSection, onSectionChange, onBookingOpen }) {
  return (
    <header className="header">
      <button
        type="button"
        className="header-logo"
        onClick={() => onSectionChange('home')}
        aria-label="ORBIT — главная"
      >
        ORBIT
      </button>

      <nav className="header-nav" aria-label="Основная навигация">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`header-nav-link ${
              currentSection === item.id ? 'active' : ''
            }`}
            aria-current={currentSection === item.id ? 'page' : undefined}
            onClick={() => onSectionChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className="btn-primary header-cta"
        onClick={onBookingOpen}
      >
        Записаться
      </button>
    </header>
  );
}

export default Header;
