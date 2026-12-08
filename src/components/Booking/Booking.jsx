import { useEffect, useState } from 'react';
import './Booking.css';

function Booking({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleClose = () => {
    setName('');
    setEmail('');
    setErrors({});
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

  const validateForm = () => {
    const newErrors = {};

    if (name.trim().length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 символа';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = 'Введите email';
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = 'Введите корректный email';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setIsSubmitted(true);
  };

  return (
    <div className="booking-overlay" onClick={handleClose}>
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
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
            <h2 className="booking-title" id="booking-title">
              Заявка отправлена
            </h2>

            <p className="booking-description">
              Спасибо, {name.trim()}! Ваши контактные данные приняты.
              Мы свяжемся с вами по адресу {email.trim()}.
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
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <h2 className="booking-title" id="booking-title">
              Оставить заявку
            </h2>

            <p className="booking-description">
              Укажите контактные данные, чтобы получить доступ к платформе.
            </p>

            <div className="booking-field">
              <input
                type="text"
                className={`booking-input ${errors.name ? 'booking-input-error' : ''}`}
                placeholder="Ваше имя"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setErrors((prev) => ({ ...prev, name: '' }));
                }}
                aria-label="Ваше имя"
                aria-invalid={Boolean(errors.name)}
              />

              {errors.name && (
                <span className="booking-error">{errors.name}</span>
              )}
            </div>

            <div className="booking-field">
              <input
                type="email"
                className={`booking-input ${errors.email ? 'booking-input-error' : ''}`}
                placeholder="Email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((prev) => ({ ...prev, email: '' }));
                }}
                aria-label="Email"
                aria-invalid={Boolean(errors.email)}
              />

              {errors.email && (
                <span className="booking-error">{errors.email}</span>
              )}
            </div>

            <button type="submit" className="btn-primary booking-submit">
              Отправить
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Booking;
