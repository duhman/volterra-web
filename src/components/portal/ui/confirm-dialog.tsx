"use client";

import * as React from "react";
import { useState, useCallback } from "react";
import { AlertTriangle, Loader2, type LucideIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ConfirmDialogProps {
  /** Controls dialog visibility */
  open: boolean;
  /** Close handler */
  onOpenChange: (open: boolean) => void;
  /** Dialog title */
  title: string;
  /** Description text */
  description: string;
  /** Confirm button label */
  confirmLabel?: string;
  /** Cancel button label */
  cancelLabel?: string;
  /** Visual variant affecting confirm button */
  variant?: "default" | "destructive";
  /** Confirm handler - can be async */
  onConfirm: () => void | Promise<void>;
  /** Optional icon for header */
  icon?: LucideIcon;
  /** Loading state during async confirm */
  isLoading?: boolean;
}

/**
 * ConfirmDialog - Confirmation dialog for actions
 *
 * @example
 * <ConfirmDialog
 *   open={showConfirm}
 *   onOpenChange={setShowConfirm}
 *   title="Deaktiver lader?"
 *   description="Laderen vil ikke kunne brukes til lading."
 *   variant="destructive"
 *   onConfirm={handleDeactivate}
 * />
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Bekreft",
  cancelLabel = "Avbryt",
  variant = "default",
  onConfirm,
  icon: Icon,
  isLoading: externalLoading,
}: ConfirmDialogProps) {
  const [internalLoading, setInternalLoading] = useState(false);
  const isLoading = externalLoading ?? internalLoading;

  const handleConfirm = async () => {
    setInternalLoading(true);
    try {
      await onConfirm();
      onOpenChange(false);
    } catch (error) {
      // Let the caller handle errors via toast
      console.error("Confirm action failed:", error);
    } finally {
      setInternalLoading(false);
    }
  };

  const IconComponent =
    Icon || (variant === "destructive" ? AlertTriangle : null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          {IconComponent && (
            <div
              className={cn(
                "mx-auto mb-4 w-12 h-12 rounded-full flex items-center justify-center",
                variant === "destructive"
                  ? "bg-highlight/10 text-highlight"
                  : "bg-muted/10 text-muted",
              )}
            >
              <IconComponent className="w-6 h-6" />
            </div>
          )}
          <DialogTitle className="text-center">{title}</DialogTitle>
          <DialogDescription className="text-center">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center gap-3 mt-4">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
            className="min-w-24"
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant === "destructive" ? "destructive" : "default"}
            onClick={handleConfirm}
            disabled={isLoading}
            className={cn(
              "min-w-24",
              variant === "destructive" &&
                "bg-highlight hover:bg-highlight/90 text-white",
            )}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Venter...
              </>
            ) : (
              confirmLabel
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ============================================
// Imperative Hook for ConfirmDialog
// ============================================

interface ConfirmOptions {
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
  icon?: LucideIcon;
}

interface UseConfirmDialogReturn {
  /** Promise-based confirm function */
  confirm: (options: ConfirmOptions) => Promise<boolean>;
  /** Dialog component to render */
  ConfirmDialogComponent: React.FC;
}

/**
 * useConfirmDialog - Imperative hook for confirmation dialogs
 *
 * @example
 * const { confirm, ConfirmDialogComponent } = useConfirmDialog();
 *
 * const handleDelete = async () => {
 *   const confirmed = await confirm({
 *     title: "Slett bruker?",
 *     description: "Denne handlingen kan ikke angres.",
 *     variant: "destructive"
 *   });
 *   if (confirmed) {
 *     // proceed with deletion
 *   }
 * };
 *
 * return (
 *   <>
 *     <button onClick={handleDelete}>Slett</button>
 *     <ConfirmDialogComponent />
 *   </>
 * );
 */
export function useConfirmDialog(): UseConfirmDialogReturn {
  const [state, setState] = useState<{
    open: boolean;
    options: ConfirmOptions | null;
    resolve: ((value: boolean) => void) | null;
  }>({
    open: false,
    options: null,
    resolve: null,
  });

  const confirm = useCallback((options: ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      setState({
        open: true,
        options,
        resolve,
      });
    });
  }, []);

  const handleConfirm = useCallback(() => {
    state.resolve?.(true);
    setState({ open: false, options: null, resolve: null });
  }, [state.resolve]);

  const handleClose = useCallback(
    (open: boolean) => {
      if (!open) {
        state.resolve?.(false);
        setState({ open: false, options: null, resolve: null });
      }
    },
    [state.resolve],
  );

  const ConfirmDialogComponent = useCallback(() => {
    if (!state.options) return null;

    return (
      <ConfirmDialog
        open={state.open}
        onOpenChange={handleClose}
        title={state.options.title}
        description={state.options.description}
        confirmLabel={state.options.confirmLabel}
        cancelLabel={state.options.cancelLabel}
        variant={state.options.variant}
        icon={state.options.icon}
        onConfirm={handleConfirm}
      />
    );
  }, [state.open, state.options, handleClose, handleConfirm]);

  return {
    confirm,
    ConfirmDialogComponent,
  };
}
