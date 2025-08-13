"use client";

import React, { useEffect, useState, useCallback } from "react";
import classNames from "classnames";

export interface ModalProps {
  show: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
  size?: "sm" | "lg" | "xl";
  centered?: boolean;
  submitText?: string;
  cancelText?: string;
  closeText?: string;
  onSubmit?: () => void;
  onCancel?: () => void;
}

export const Modal: React.FC<ModalProps> = ({
  show,
  onClose,
  title,
  children,
  size,
  centered = true,
  submitText,
  cancelText,
  closeText,
  onSubmit,
  onCancel,
}) => {
  const [visible, setVisible] = useState(show);
  const [animate, setAnimate] = useState(false);

  // Handle show/hide animations
  useEffect(() => {
    if (show) {
      setVisible(true);
      requestAnimationFrame(() => setAnimate(true));
    } else {
      setAnimate(false);
      const timeout = setTimeout(() => setVisible(false), 150); // matches Bootstrap fade
      return () => clearTimeout(timeout);
    }
  }, [show]);

  // Close on Esc key
  const escHandler = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && show) {
        onClose();
      }
    },
    [show, onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", escHandler);
    return () => document.removeEventListener("keydown", escHandler);
  }, [escHandler]);

  if (!visible) return null;

  return (
    <>
      {/* Modal */}
      <div
        className={classNames("modal", { fade: true, show: animate })}
        style={{ display: "block" }}
        role='dialog'
      >
        <div
          className={classNames(
            "modal-dialog",
            size && `modal-${size}`,
            centered && "modal-dialog-centered"
          )}
        >
          <div className='modal-content'>
            {/* Header */}
            {title && (
              <div className='modal-header'>
                <h5 className='modal-title'>{title}</h5>
                {closeText && (
                  <button
                    type='button'
                    className='btn-close'
                    onClick={onClose}
                    aria-label='Close'
                  ></button>
                )}
              </div>
            )}

            {/* Body */}
            <div className='modal-body'>{children}</div>

            {/* Footer */}
            <div className='modal-footer'>
              {cancelText && (
                <button
                  type='button'
                  className='btn btn-secondary'
                  onClick={onCancel || onClose}
                >
                  {cancelText}
                </button>
              )}
              {submitText && (
                <button
                  type='button'
                  className='btn btn-primary'
                  onClick={onSubmit}
                >
                  {submitText}
                </button>
              )}
              {closeText && !submitText && !cancelText && (
                <button
                  type='button'
                  className='btn btn-secondary'
                  onClick={onClose}
                >
                  {closeText}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div
        className={classNames("modal-backdrop", { fade: true, show: animate })}
        style={{ position: "fixed" }}
        onClick={onClose}
      ></div>
    </>
  );
};
