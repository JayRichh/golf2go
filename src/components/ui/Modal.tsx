import { useEffect, useRef } from "react";

import { cn } from "~/utils/cn";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  /** Accessible label when there is no visible title (e.g. image lightbox) */
  ariaLabel?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Native <dialog> opened with showModal(): the browser traps Tab, closes on Escape,
 * makes the page behind inert and returns focus to the opener on close.
 */
export function Modal({ isOpen, onClose, title, ariaLabel, children, className }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    if (!isOpen) return;
    // showModal() does not stop the page behind from scrolling.
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // The panel fills the dialog box, so a click on the dialog element itself is a backdrop click.
      onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      aria-label={title ? undefined : ariaLabel ?? "Dialog"}
      {...(title ? { "aria-labelledby": "modal-title" } : {})}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      {/* Children mount only while open, so the lightbox image is not fetched for every tile. */}
      {isOpen && (
        <div
          className={cn(
            "relative animate-fade-in bg-background",
            "rounded-xl shadow-xl border-2 border-border",
            "w-full max-w-lg p-6",
            className
          )}
        >
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close dialog"
            className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-background text-foreground-secondary transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <span aria-hidden="true">✕</span>
          </button>
          {title && (
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
              <h2 id="modal-title" className="text-xl font-semibold">
                {title}
              </h2>
            </div>
          )}
          {children}
        </div>
      )}
    </dialog>
  );
}
