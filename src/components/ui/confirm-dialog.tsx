"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/button";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  /** "danger" for destructive actions such as deleting. */
  tone?: "primary" | "danger";
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

/**
 * A modal asking the user to confirm an action. The native <dialog> gives
 * the backdrop, focus handling and closing with Escape.
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  tone = "primary",
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-dialog-title"
      // Escape: let the parent decide, and don't close while working.
      onCancel={(event) => {
        event.preventDefault();
        if (!loading) onCancel();
      }}
      className="m-auto w-full max-w-md rounded-2xl p-6 shadow-xl backdrop:bg-slate-900/40"
    >
      <h2
        id="confirm-dialog-title"
        className="text-lg font-semibold text-slate-900"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{message}</p>

      <div className="mt-6 flex justify-end gap-3">
        <Button
          variant="outline"
          size="md"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button variant={tone} size="md" onClick={onConfirm} disabled={loading}>
          {loading ? "Please wait..." : confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
