export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={title}>
      <div>
        <h2>{title}</h2>

        <div>{children}</div>

        <button type="button" onClick={onClose}>
          Fermer
        </button>
      </div>
    </div>
  );
}
