export function AddMessage({ show }) {
  return (
    <div className={`added-to-cart ${show ? 'visible' : ''}`}>
      <img src="images/icons/checkmark.png" />
      Added
    </div>
  );
}
