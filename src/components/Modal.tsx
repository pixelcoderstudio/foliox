import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

type ModalProps = {
  label: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
};

// Native dialogs provide focus containment, inert background and Escape semantics.
export function Modal({ label, children, onClose, className = '' }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const node = dialog.current!;
    const oldOverflow = document.documentElement.style.overflow;
    node.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      node.close();
      document.documentElement.style.overflow = oldOverflow;
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      aria-label={label}
      className={`modal ${className}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button type="button" onClick={onClose} className="icon-button modal-close" aria-label="Close dialog">
          <X />
        </button>
        {children}
      </div>
    </dialog>,
    document.body,
  );
}
