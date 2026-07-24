"use client";

import Modal from "./Modal";

export default function ConfirmDialog({
  title,
  body,
  confirmLabel = "Ya, lanjutkan",
  danger = false,
  pending = false,
  onConfirm,
  onCancel,
}: {
  title: string;
  body: React.ReactNode;
  confirmLabel?: string;
  danger?: boolean;
  pending?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <Modal title={title} onClose={onCancel}>
      <div className="p-5 text-sm">{body}</div>
      <div
        className="flex justify-end gap-2 border-t px-5 py-3"
        style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
      >
        <button onClick={onCancel} className="btn btn-ghost" disabled={pending}>
          Batal
        </button>
        <button
          onClick={onConfirm}
          disabled={pending}
          className={`btn ${danger ? "btn-danger" : "btn-primary"}`}
        >
          {pending && <span className="spinner" />}
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
