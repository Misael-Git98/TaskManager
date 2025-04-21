import styles from "../styles/DeleteModal.module.css";

function DeleteModal({ username, onConfirm, onCancel }) {
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <p>
          ¿Estás seguro de que querés eliminar a <strong>{username}</strong>?
        </p>
        <div className={styles.buttons}>
          <button onClick={onConfirm} className={styles.confirm}>Eliminar</button>
          <button onClick={onCancel} className={styles.cancel}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
