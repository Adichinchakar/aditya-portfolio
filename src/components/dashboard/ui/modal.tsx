"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { type ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
}

export function Modal({ open, onOpenChange, title, description, children }: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="fixed inset-0 z-[100] backdrop-blur-sm"
          style={{ background: "var(--dash-overlay)" }}
        />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 dash-animate-scale"
          style={{
            background: "var(--dash-card)",
            border: "1px solid var(--dash-card-border)",
            borderRadius: "var(--dash-radius-lg)",
            padding: "24px",
          }}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div>
              <Dialog.Title
                className="text-lg font-semibold"
                style={{ color: "var(--dash-text-primary)" }}
              >
                {title}
              </Dialog.Title>
              {description && (
                <Dialog.Description
                  className="text-sm mt-1"
                  style={{ color: "var(--dash-text-muted)" }}
                >
                  {description}
                </Dialog.Description>
              )}
            </div>
            <Dialog.Close asChild>
              <button
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: "var(--dash-text-muted)" }}
                aria-label="Close dialog"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--dash-card-border)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          {/* Body */}
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
