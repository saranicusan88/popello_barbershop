import { useEffect, useRef } from "react";

export default function BookingDialog({ onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();

    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      className="booking-dialog"
      ref={dialogRef}
      aria-labelledby="booking-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="booking-dialog__content">
        <div className="booking-dialog__header">
          <div>
            <p className="eyebrow">POPELO BARBERSHOP</p>
            <h2 id="booking-dialog-title">Programează-te</h2>
          </div>
          <button
            className="booking-dialog__close"
            type="button"
            aria-label="Închide fereastra"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form
          className="booking-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="booking-field">
            <span>Nume</span>
            <input
              name="name"
              type="text"
              autoComplete="name"
              autoFocus
              required
            />
          </label>

          <label className="booking-field">
            <span>Telefon</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
            />
          </label>

          <label className="booking-field">
            <span>Serviciu</span>
            <select name="service" defaultValue="" required>
              <option value="" disabled>Alege un serviciu</option>
              <option value="tuns">Tuns</option>
              <option value="styling">Styling</option>
              <option value="vopsit">Vopsit</option>
              <option value="barba">Aranjat barbă</option>
            </select>
          </label>

          <div className="booking-form__row">
            <label className="booking-field">
              <span>Data preferată</span>
              <input name="date" type="date" />
            </label>

            <label className="booking-field">
              <span>Ora preferată</span>
              <input name="time" type="time" />
            </label>
          </div>

         
          <div className="booking-form__actions">
            <button
              className="button button--outline"
              type="button"
              onClick={onClose}
            >
              Închide
            </button>
            <button className="button button--coral" type="submit" disabled>
              Trimite cererea
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
