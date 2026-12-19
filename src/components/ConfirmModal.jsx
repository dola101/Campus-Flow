import { useEffect, useRef } from "react";
import Modal from "./Modal";

// Reusable confirmation modal for destructive actions (rendered through a portal)
export default function ConfirmModal({ title = "Are you sure?", message, confirmText = "Delete", onConfirm, onCancel }) {
  const cancelRef = useRef(null);
  useEffect(() => { cancelRef.current?.focus(); }, []);
  return (
    <Modal title={title} onClose={onCancel}>
      <p>{message}</p>
      <div className="actions end">
        <button ref={cancelRef} onClick={onCancel}>Cancel</button>
        <button className="danger" onClick={onConfirm}>{confirmText}</button>
      </div>
    </Modal>
  );
}
