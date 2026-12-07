
import { useEffect, useState } from 'react';
import './Booking.css';

function BookingModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleClose = () => {
    setName('');
    setEmail('');
    setIsSubmitted(false);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim()) return;

    setIsSubmitted(true);
  };

  return (
    <div className="booking-overlay" onClick={handleClose}>
      <div
        className="booking-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="booking-header">
          <span className="booking-eyebrow">ЗАПИСЬ В ORBIT</span>

          <button
            type="button"
            className="booking-close"
            onClick={handleClose}
            aria-label="Закрыть"
          >
            ×
          </button>
        </div>

        {isSubmitted ? (
          <div className="booking-success">
            <h2 className="booking-title">Заявка отправлена</h2>

            <p className="booking-description">
              Спасибо, {name}. Мы свяжемся с вами по адресу {email}.
            </p>

            <button
              type="button"
              className="btn-primary booking-submit"
              onClick={handleClose}
            >
              Готово
            </button>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit}>
            <h2 className="booking-title">Оставить заявку</h2>

            <p className="booking-description">
              Укажите контактные данные, чтобы получить доступ к платформе.
            </p>

            <input
              type="text"
              className="booking-input"
              placeholder="Ваше имя"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <input
              type="email"
              className="booking-input"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <button
              type="submit"
              className="btn-primary booking-submit"
            >
              Отправить
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default BookingModal;
