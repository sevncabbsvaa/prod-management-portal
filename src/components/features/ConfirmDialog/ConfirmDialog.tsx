import Button from "../../elements/Button/Button";
import Modal from "../../elements/Modal/Modal";
import type { ConfirmDialogProps } from "./types";


export default function ConfirmDialog({open, title, message, error, confirmLabel = 'Delete', loading, onConfirm, onCancel}: ConfirmDialogProps) {
    return (
        <Modal open={open} onClose={onCancel}>
            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">{message}</p>
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
            <div className="mt-6 flex justify-end gap-2">
                <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                <Button
                    onClick={onConfirm}
                    disabled={loading}>
                {loading ? 'Deleting...' : confirmLabel}
                </Button>
            </div>
        </Modal>
    )
}